import request from 'supertest'
import jwt from 'jsonwebtoken'
import app from '../server.js'
import productModel from '../models/productModel.js'
import orderModel from '../models/orderModel.js'
import inventoryModel from '../models/inventoryModel.js'
import { ensureInventoryForProduct } from '../services/inventoryService.js'

const adminToken = jwt.sign(
  { id: 'test-admin', role: 'admin' },
  process.env.JWT_SECRET || 'hookedoncakes-test-secret'
)

const address = {
  name: 'Stock Tester',
  phone: '9876543210',
  addressLine1: '12 Test Street',
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400001'
}

const makeProduct = async (overrides = {}) =>
  productModel.create({
    name: `Stock Cake ${Math.random().toString(36).slice(2, 7)}`,
    description: 'A cake used by the inventory tests.',
    images: ['https://example.test/cake.jpg'],
    category: 'Cakes',
    sizes: {
      '1 Kg': { price: 500, portion: 6, weight: '1 kg', serves: '6' },
      '1/2 Kg': { price: 300, portion: 3, weight: '500 g', serves: '3' }
    },
    date: Date.now(),
    ...overrides
  })

const stockOf = async (productId, size) => {
  const row = await inventoryModel.findOne({ productId, size })
  return row?.stock
}

const setStock = async (productId, size, stock) => {
  await inventoryModel.findOneAndUpdate(
    { productId, size },
    { $set: { stock } },
    { upsert: true, new: true }
  )
}

describe('inventory, state machine, and refunds', () => {
  let token
  let userId

  beforeAll(async () => {
    const register = await request(app).post('/api/user/register').send({
      name: 'Stock Tester',
      email: `stock-test-${Date.now()}@example.com`,
      password: 'StrongPass123!'
    })
    token = register.body.token
    userId = register.body.user.id
  })

  const makeOrder = (product, items, overrides = {}) =>
    request(app)
      .post('/api/order/create')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: items.map(({ size, qty }) => ({ productId: String(product._id), size, qty })),
        address,
        paymentMethod: 'cod',
        ...overrides
      })

  test('an order reserves stock for each line', async () => {
    const product = await makeProduct()
    await ensureInventoryForProduct(product)
    await setStock(product._id, '1 Kg', 10)

    const response = await makeOrder(product, [{ size: '1 Kg', qty: 3 }])
    expect(response.status).toBe(200)
    expect(await stockOf(product._id, '1 Kg')).toBe(7)
  })

  test('a failed line rolls back the stock already reserved', async () => {
    const product = await makeProduct()
    await ensureInventoryForProduct(product)
    await setStock(product._id, '1 Kg', 5)
    await setStock(product._id, '1/2 Kg', 1)
    const before = await orderModel.countDocuments({ userId })

    const response = await makeOrder(product, [
      { size: '1 Kg', qty: 2 },
      { size: '1/2 Kg', qty: 2 }
    ])

    expect(response.status).toBe(409)
    expect(await stockOf(product._id, '1 Kg')).toBe(5)
    expect(await stockOf(product._id, '1/2 Kg')).toBe(1)
    expect(await orderModel.countDocuments({ userId })).toBe(before)
  })

  test('concurrent orders cannot oversell the last units', async () => {
    const product = await makeProduct()
    await ensureInventoryForProduct(product)
    await setStock(product._id, '1 Kg', 5)

    const responses = await Promise.all(
      Array.from({ length: 10 }, () => makeOrder(product, [{ size: '1 Kg', qty: 1 }]))
    )
    const accepted = responses.filter((response) => response.status === 200)

    expect(accepted).toHaveLength(5)
    expect(responses.filter((response) => response.status === 409)).toHaveLength(5)
    expect(await stockOf(product._id, '1 Kg')).toBe(0)
  })

  test('cancelling an order restocks once and ignores a replay', async () => {
    const product = await makeProduct()
    await ensureInventoryForProduct(product)
    await setStock(product._id, '1 Kg', 6)

    const created = await makeOrder(product, [{ size: '1 Kg', qty: 2 }])
    expect(await stockOf(product._id, '1 Kg')).toBe(4)

    const first = await request(app)
      .post(`/api/order/${created.body.order._id}/cancel`)
      .set('Authorization', `Bearer ${token}`)
      .send({ note: 'Changed my mind' })

    expect(first.status).toBe(200)
    expect(first.body.order.status).toBe('cancelled')
    expect(await stockOf(product._id, '1 Kg')).toBe(6)

    const second = await request(app)
      .post(`/api/order/${created.body.order._id}/cancel`)
      .set('Authorization', `Bearer ${token}`)
      .send({})

    expect(second.status).toBe(200)
    expect(second.body.idempotentReplay).toBe(true)
    expect(await stockOf(product._id, '1 Kg')).toBe(6)
    expect((await orderModel.findById(created.body.order._id)).auditTrail.at(-1).action).toBe('cancelled')
  })

  test('the status machine rejects a skipped step and records the valid ones', async () => {
    const product = await makeProduct()
    await ensureInventoryForProduct(product)
    await setStock(product._id, '1 Kg', 5)
    const created = await makeOrder(product, [{ size: '1 Kg', qty: 1 }])
    const orderId = created.body.order._id

    const skipped = await request(app)
      .patch(`/api/order/admin/${orderId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'baking' })
    expect(skipped.status).toBe(409)

    for (const status of ['confirmed', 'baking', 'out_for_delivery', 'delivered']) {
      const response = await request(app)
        .patch(`/api/order/admin/${orderId}/status`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status })
      expect(response.status).toBe(200)
      expect(response.body.order.status).toBe(status)
    }

    const order = await orderModel.findById(orderId)
    expect(order.auditTrail.map((entry) => entry.to)).toEqual([
      'placed',
      'confirmed',
      'baking',
      'out_for_delivery',
      'delivered'
    ])
  })

  test('an admin refund is idempotent and restocks an undelivered order', async () => {
    const product = await makeProduct()
    await ensureInventoryForProduct(product)
    await setStock(product._id, '1 Kg', 8)
    const created = await makeOrder(product, [{ size: '1 Kg', qty: 2 }])
    const orderId = created.body.order._id

    const paid = await request(app)
      .post(`/api/order/admin/${orderId}/mark-paid`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ note: 'Cash collected' })
    expect(paid.status).toBe(200)
    expect(paid.body.order.paymentStatus).toBe('paid')

    const refund = await request(app)
      .post(`/api/order/admin/${orderId}/refund`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reason: 'Customer complaint' })
    expect(refund.status).toBe(200)
    expect(refund.body.order.paymentStatus).toBe('refunded')
    expect(await stockOf(product._id, '1 Kg')).toBe(8)

    const replay = await request(app)
      .post(`/api/order/admin/${orderId}/refund`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({})
    expect(replay.status).toBe(200)
    expect(replay.body.idempotentReplay).toBe(true)
    expect(await stockOf(product._id, '1 Kg')).toBe(8)

    const order = await orderModel.findById(orderId)
    expect(order.auditTrail.some((entry) => entry.action === 'refunded')).toBe(true)
  })

  test('a delivered order is refunded without returning stock', async () => {
    const product = await makeProduct()
    await ensureInventoryForProduct(product)
    await setStock(product._id, '1 Kg', 4)
    const created = await makeOrder(product, [{ size: '1 Kg', qty: 1 }])
    const orderId = created.body.order._id

    for (const status of ['confirmed', 'baking', 'out_for_delivery', 'delivered']) {
      await request(app)
        .patch(`/api/order/admin/${orderId}/status`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status })
    }
    await request(app)
      .post(`/api/order/admin/${orderId}/mark-paid`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({})

    const refund = await request(app)
      .post(`/api/order/admin/${orderId}/refund`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({})
    expect(refund.status).toBe(200)
    expect(await stockOf(product._id, '1 Kg')).toBe(3)
    expect(await orderModel.findById(orderId).then((order) => order.restockedAt)).toBeNull()
  })

  test('a paid order cannot be cancelled into a refund by the customer', async () => {
    const product = await makeProduct()
    await ensureInventoryForProduct(product)
    const created = await makeOrder(product, [{ size: '1 Kg', qty: 1 }])
    const orderId = created.body.order._id

    await request(app)
      .post(`/api/order/admin/${orderId}/mark-paid`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({})

    const response = await request(app)
      .post(`/api/order/${orderId}/cancel`)
      .set('Authorization', `Bearer ${token}`)
      .send({})
    expect(response.status).toBe(409)
  })

  test('only an admin can mark paid or refund', async () => {
    const product = await makeProduct()
    await ensureInventoryForProduct(product)
    const created = await makeOrder(product, [{ size: '1 Kg', qty: 1 }])
    const orderId = created.body.order._id

    const markPaid = await request(app)
      .post(`/api/order/admin/${orderId}/mark-paid`)
      .set('Authorization', `Bearer ${token}`)
      .send({})
    expect(markPaid.status).toBe(401)

    const refund = await request(app)
      .post(`/api/order/admin/${orderId}/refund`)
      .set('Authorization', `Bearer ${token}`)
      .send({})
    expect(refund.status).toBe(401)
  })
})
