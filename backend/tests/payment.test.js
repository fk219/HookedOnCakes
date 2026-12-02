import crypto from 'node:crypto'
import request from 'supertest'
import app from '../server.js'
import orderModel from '../models/orderModel.js'
import productModel from '../models/productModel.js'

process.env.JWT_SECRET = process.env.JWT_SECRET || 'hookedoncakes-test-secret'
process.env.RAZORPAY_KEY_SECRET = 'test-razorpay-key-secret'
process.env.RAZORPAY_WEBHOOK_SECRET = 'test-razorpay-webhook-secret'

const mongoUri = process.env.MONGO_URI
const hasMongo =
  Boolean(mongoUri) &&
  !mongoUri.includes('username:password') &&
  !mongoUri.includes('cluster.mongodb.net/database')
const describeIfMongo = hasMongo ? describe : describe.skip

const address = {
  name: 'Order Test',
  phone: '9876543210',
  addressLine1: '12 Test Street',
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400001'
}

const signedWebhook = (body) => {
  const raw = JSON.stringify(body)
  const signature = crypto
    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(raw)
    .digest('hex')
  return { raw, signature }
}

describeIfMongo('payment and order idempotency', () => {
  let token
  let product
  let userId

  beforeAll(async () => {
    const email = `payment-test-${Date.now()}@example.com`
    const register = await request(app).post('/api/user/register').send({
      name: 'Payment Test',
      email,
      password: 'StrongPass123!'
    })
    token = register.body.token
    userId = register.body.user?.id

    product = await productModel.create({
      name: 'Payment Test Cake',
      description: 'A cake used by the payment tests.',
      images: ['https://example.test/cake.jpg'],
      category: 'Cakes',
      sizes: {
        '1/2 Kg': { price: 500, portion: 4, weight: '500 g', serves: '4' }
      },
      date: Date.now()
    })
  })

  const makeOrder = async (idempotencyKey) => {
    const response = await request(app)
      .post('/api/order/create')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [{ productId: String(product._id), size: '1/2 Kg', qty: 2 }],
        address,
        paymentMethod: 'cod',
        ...(idempotencyKey ? { idempotencyKey } : {})
      })
    return response
  }

  it('creates an order with server-side pricing and delivery fee', async () => {
    const response = await makeOrder()
    expect(response.status).toBe(200)
    expect(response.body.success).toBe(true)
    expect(response.body.order.subtotal).toBe(1000)
    expect(response.body.order.deliveryFee).toBe(100)
    expect(response.body.order.total).toBe(1100)
  })

  it('replays an order for the same idempotency key', async () => {
    const key = `order-key-${Date.now()}`
    const first = await makeOrder(key)
    const second = await makeOrder(key)

    expect(first.status).toBe(200)
    expect(second.status).toBe(200)
    expect(second.body.idempotentReplay).toBe(true)
    expect(second.body.order._id).toBe(first.body.order._id)
    expect(await orderModel.countDocuments({ userId, idempotencyKey: key })).toBe(1)
  })

  it('rejects negative or unknown quantities and sizes', async () => {
    const badQty = await request(app)
      .post('/api/order/create')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [{ productId: String(product._id), size: '1/2 Kg', qty: -1 }],
        address,
        paymentMethod: 'cod'
      })
    expect(badQty.status).toBe(400)

    const badSize = await request(app)
      .post('/api/order/create')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [{ productId: String(product._id), size: '9 Kg', qty: 1 }],
        address,
        paymentMethod: 'cod'
      })
    expect(badSize.status).toBe(400)
  })

  it('marks a gateway order paid from a correctly signed webhook', async () => {
    const created = await makeOrder()
    const order = await orderModel.findById(created.body.order._id)
    order.gateway = 'razorpay'
    order.gatewayRefs = { orderId: 'order_webhook_1' }
    order.paymentStatus = 'pending'
    await order.save()

    const body = {
      event: 'payment.captured',
      event_id: 'evt_captured_1',
      payload: {
        payment: {
          entity: {
            id: 'pay_webhook_1',
            order_id: 'order_webhook_1',
            amount: Math.round(order.total * 100),
            currency: 'INR',
            status: 'captured'
          }
        }
      }
    }
    const { raw, signature } = signedWebhook(body)

    const response = await request(app)
      .post('/api/payment/razorpay/webhook')
      .set('Content-Type', 'application/json')
      .set('x-razorpay-signature', signature)
      .send(raw)

    expect(response.status).toBe(200)
    expect(response.body.paid).toBe(true)

    const paid = await orderModel.findById(order._id)
    expect(paid.paymentStatus).toBe('paid')
    expect(paid.status).toBe('confirmed')
    expect(paid.gatewayRefs.paymentId).toBe('pay_webhook_1')
    expect(paid.paidAt).toBeTruthy()
  })

  it('is idempotent for repeated webhook deliveries', async () => {
    const created = await makeOrder()
    const order = await orderModel.findById(created.body.order._id)
    order.gateway = 'razorpay'
    order.gatewayRefs = { orderId: 'order_webhook_2' }
    order.paymentStatus = 'pending'
    await order.save()

    const body = {
      event: 'payment.captured',
      event_id: 'evt_captured_2',
      payload: {
        payment: {
          entity: {
            id: 'pay_webhook_2',
            order_id: 'order_webhook_2',
            amount: Math.round(order.total * 100),
            currency: 'INR',
            status: 'captured'
          }
        }
      }
    }
    const { raw, signature } = signedWebhook(body)

    const first = await request(app)
      .post('/api/payment/razorpay/webhook')
      .set('Content-Type', 'application/json')
      .set('x-razorpay-signature', signature)
      .send(raw)
    const second = await request(app)
      .post('/api/payment/razorpay/webhook')
      .set('Content-Type', 'application/json')
      .set('x-razorpay-signature', signature)
      .send(raw)

    expect(first.body.paid).toBe(true)
    expect(second.body.duplicate).toBe(true)
  })

  it('rejects a bad signature and an amount mismatch', async () => {
    const created = await makeOrder()
    const order = await orderModel.findById(created.body.order._id)
    order.gateway = 'razorpay'
    order.gatewayRefs = { orderId: 'order_webhook_3' }
    order.paymentStatus = 'pending'
    await order.save()

    const badSignature = await request(app)
      .post('/api/payment/razorpay/webhook')
      .set('Content-Type', 'application/json')
      .set('x-razorpay-signature', 'deadbeef')
      .send(JSON.stringify({ event: 'payment.captured' }))
    expect(badSignature.status).toBe(400)

    const body = {
      event: 'payment.captured',
      payload: {
        payment: {
          entity: {
            id: 'pay_webhook_3',
            order_id: 'order_webhook_3',
            amount: 1,
            currency: 'INR',
            status: 'captured'
          }
        }
      }
    }
    const { raw, signature } = signedWebhook(body)
    const mismatch = await request(app)
      .post('/api/payment/razorpay/webhook')
      .set('Content-Type', 'application/json')
      .set('x-razorpay-signature', signature)
      .send(raw)

    expect(mismatch.status).toBe(400)
    expect((await orderModel.findById(order._id)).paymentStatus).toBe('pending')
  })

  it('verifies a checkout signature and rejects a mismatch', async () => {
    const created = await makeOrder()
    const order = await orderModel.findById(created.body.order._id)
    order.gateway = 'razorpay'
    order.gatewayRefs = { orderId: 'order_checkout_1' }
    order.paymentStatus = 'pending'
    await order.save()

    const rpOrderId = 'order_checkout_1'
    const rpPaymentId = 'pay_checkout_1'
    const signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${rpOrderId}|${rpPaymentId}`)
      .digest('hex')

    const verified = await request(app)
      .post('/api/payment/razorpay/verify')
      .set('Authorization', `Bearer ${token}`)
      .send({ orderId: String(order._id), razorpayOrderId: rpOrderId, razorpayPaymentId: rpPaymentId, razorpaySignature: signature })
    expect(verified.status).toBe(200)
    expect(verified.body.paid).toBe(true)

    const invalid = await request(app)
      .post('/api/payment/razorpay/verify')
      .set('Authorization', `Bearer ${token}`)
      .send({ orderId: String(order._id), razorpayOrderId: rpOrderId, razorpayPaymentId: rpPaymentId, razorpaySignature: 'bad' })
    expect(invalid.status).toBe(400)

    const paid = await orderModel.findById(order._id)
    expect(paid.paymentStatus).toBe('paid')
  })
})
