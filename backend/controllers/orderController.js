import mongoose from 'mongoose'
import Razorpay from 'razorpay'
import orderModel from '../models/orderModel.js'
import productModel from '../models/productModel.js'
import userModel from '../models/userModel.js'
import { enqueueEmail } from '../services/emailOutboxService.js'
import { releaseItems, reserveItems } from '../services/inventoryService.js'
import { assertTransition } from '../services/orderStateMachine.js'
import { hasTransactionSupport, withTransaction } from '../services/transaction.js'

const DELIVERY_FEE = 100
const TAX_RATE = 0.0

const httpError = (statusCode, message) => {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

const auditEntry = ({ action, from = '', to = '', actorId = '', actorRole = '', note = '' }) => ({
  action,
  from,
  to,
  actorId: String(actorId || ''),
  actorRole,
  note,
  at: new Date()
})

const emailOrderSnapshot = (order, items = []) => ({
  _id: String(order._id),
  status: order.status,
  total: order.total,
  items: items.map((item) => ({
    qty: item.qty,
    size: item.size,
    unitPrice: item.unitPrice,
    productId: {
      name: item.label || item.productId?.name || 'Cake'
    }
  }))
})

const findOrderFor = async (id, userId = null) => {
  if (!mongoose.Types.ObjectId.isValid(id)) throw httpError(404, 'Not found')
  const order = await orderModel.findById(id)
  if (!order) throw httpError(404, 'Not found')
  if (userId && String(order.userId) !== String(userId)) throw httpError(403, 'Forbidden')
  return order
}

/**
 * Move an order along the state machine. The conditional status filter makes a
 * concurrent transition lose cleanly instead of overwriting another actor.
 * Inventory is released exactly once for a cancellation, guarded by
 * restockedAt, and the audit entry records who moved it.
 */
async function transitionOrder({ orderId, to, actorId = '', actorRole = '', userId = null, note = '', action = 'status' }) {
  const order = await findOrderFor(orderId, userId)
  const user = await userModel
    .findById(order.userId)
    .select('email name emailNotifications')
    .lean()

  if (order.status === to) {
    return { order, idempotentReplay: true }
  }

  assertTransition(order.status, to)

  if (to === 'cancelled' && order.paymentStatus === 'paid') {
    throw httpError(409, 'Paid orders must be refunded by an admin')
  }

  const restock = to === 'cancelled' && !order.restockedAt
  const now = new Date()

  const updated = await withTransaction(async (session) => {
    const options = session ? { session } : {}
    const next = await orderModel.findOneAndUpdate(
      { _id: order._id, status: order.status },
      {
        $set: { status: to, ...(restock ? { restockedAt: now } : {}) },
        $push: {
          auditTrail: auditEntry({
            action,
            from: order.status,
            to,
            actorId,
            actorRole,
            note
          })
        }
      },
      { new: true, ...options }
    )

    if (!next) throw httpError(409, 'Order changed; refresh and try again')
    if (restock) await releaseItems(order.items, session)
    if (user?.emailNotifications) {
      await enqueueEmail({
        type: 'order_status',
        to: user.email,
        dedupeKey: `order-status:${next._id}:${to}`,
        payload: { name: user.name, order: emailOrderSnapshot(next), status: to },
        session
      })
    }
    return next
  })

  return { order: updated, idempotentReplay: false }
}

const createOrder = async (req, res) => {
  try {
    const { items, address, paymentMethod, idempotencyKey } = req.body
    if (!items || !Array.isArray(items) || items.length === 0) return res.status(400).json({ success: false, message: 'Items required' })
    if (!address || typeof address !== 'object') return res.status(400).json({ success: false, message: 'Address required' })
    const requiredAddress = ['name', 'phone', 'addressLine1', 'city', 'pincode']
    const missingAddress = requiredAddress.filter((field) => !String(address[field] || '').trim())
    if (missingAddress.length) {
      return res.status(400).json({ success: false, message: `Address missing: ${missingAddress.join(', ')}` })
    }
    if (idempotencyKey !== undefined && (typeof idempotencyKey !== 'string' || idempotencyKey.trim().length < 8 || idempotencyKey.length > 128)) {
      return res.status(400).json({ success: false, message: 'Idempotency key must be 8 to 128 characters' })
    }
    const key = idempotencyKey ? idempotencyKey.trim() : null
    if (key) {
      const existing = await orderModel.findOne({ userId: req.userId, idempotencyKey: key }).populate('items.productId')
      if (existing) return res.json({ success: true, order: existing, idempotentReplay: true })
    }

    const populated = []
    for (const it of items) {
      if (!mongoose.Types.ObjectId.isValid(it.productId)) {
        return res.status(400).json({ success: false, message: 'Invalid product' })
      }
      const qty = Number(it.qty ?? 1)
      if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
        return res.status(400).json({ success: false, message: 'Quantity must be between 1 and 20' })
      }
      const p = await productModel.findById(it.productId)
      if (!p) return res.status(400).json({ success: false, message: 'Invalid product' })
      const sizeObj = p.sizes?.get ? p.sizes.get(it.size) : p.sizes?.[it.size]
      if (!sizeObj) {
        return res.status(400).json({ success: false, message: `Unknown size for ${p.name || 'product'}` })
      }
      const unitPrice = Number(sizeObj?.price || p.price || 0)
      if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
        return res.status(400).json({ success: false, message: 'Product has no valid price' })
      }
      populated.push({
        productId: p._id,
        size: it.size,
        isEggless: !!it.isEggless,
        crumbFlavor: it.crumbFlavor || '',
        shape: it.shape || '',
        qty,
        unitPrice,
        label: p.name
      })
    }

    const subtotal = populated.reduce((s, x) => s + x.unitPrice * x.qty, 0)
    const tax = Math.round(subtotal * TAX_RATE)
    const total = subtotal + DELIVERY_FEE + tax
    const user = await userModel.findById(req.userId)
    const transactional = await hasTransactionSupport()

    let order
    let reserved = []
    try {
      order = await withTransaction(async (session) => {
        const options = session ? { session } : {}
        reserved = await reserveItems(populated, session)
        const [created] = await orderModel.create(
          [{
            userId: req.userId,
            items: populated.map(({ label, ...item }) => item),
            subtotal,
            deliveryFee: DELIVERY_FEE,
            tax,
            total,
            address,
            paymentMethod,
            auditTrail: [auditEntry({ action: 'created', to: 'placed', actorId: req.userId, actorRole: 'customer' })],
            ...(key ? { idempotencyKey: key } : {})
          }],
          options
        )
        if (user?.emailNotifications) {
          await enqueueEmail({
            type: 'order_confirmation',
            to: user.email,
            dedupeKey: `order-confirmation:${created._id}`,
            payload: {
              name: user.name,
              order: emailOrderSnapshot(created, populated)
            },
            session
          })
        }
        return created
      })
    } catch (error) {
      // Standalone servers have no transaction to roll back; put the reserved
      // units back. A replica set already rolled the whole unit of work back.
      if (!transactional && reserved.length) {
        await releaseItems(reserved).catch((releaseError) => {
          console.error('Inventory rollback failed:', releaseError)
        })
      }
      if (error?.code === 11000 && key) {
        const existing = await orderModel.findOne({ userId: req.userId, idempotencyKey: key }).populate('items.productId')
        if (existing) return res.json({ success: true, order: existing, idempotentReplay: true })
      }
      throw error
    }

    const orderWithProducts = await orderModel.findById(order._id).populate('items.productId')

    res.json({ success: true, order: orderWithProducts, idempotentReplay: false })
  } catch (err) {
    if (err.statusCode) {
      return res.status(err.statusCode).json({ success: false, message: err.message })
    }
    console.error('Error creating order:', err)
    res.status(500).json({ success: false, message: 'Error creating order', error: err.message })
  }
}

const myOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.userId }).sort({ createdAt: -1 })
    res.json({ success: true, orders })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching orders' })
  }
}

const getOrder = async (req, res) => {
  try {
    const order = await findOrderFor(req.params.id, req.userId)
    res.json({ success: true, order })
  } catch (err) {
    res.status(err.statusCode || 500).json({ success: false, message: err.statusCode ? err.message : 'Error fetching order' })
  }
}

const cancelOrder = async (req, res) => {
  try {
    const result = await transitionOrder({
      orderId: req.params.id,
      to: 'cancelled',
      userId: req.userId,
      actorId: req.userId,
      actorRole: 'customer',
      action: 'cancelled',
      note: req.body?.note || ''
    })
    res.json({ success: true, order: result.order, idempotentReplay: result.idempotentReplay })
  } catch (err) {
    res.status(err.statusCode || 500).json({ success: false, message: err.statusCode ? err.message : 'Error cancelling order' })
  }
}

const adminListOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({}).sort({ createdAt: -1 }).populate('userId', 'name email')
    res.json({ success: true, orders })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error listing orders' })
  }
}

const adminUpdateStatus = async (req, res) => {
  try {
    const { status, note } = req.body
    const result = await transitionOrder({
      orderId: req.params.id,
      to: status,
      actorId: req.admin?.id || req.admin?._id || 'admin',
      actorRole: 'admin',
      action: 'status',
      note
    })
    res.json({ success: true, order: result.order, idempotentReplay: result.idempotentReplay })
  } catch (err) {
    if (!err.statusCode) console.error('Error updating order status:', err)
    res.status(err.statusCode || 500).json({ success: false, message: err.statusCode ? err.message : 'Error updating status' })
  }
}

const adminMarkPaid = async (req, res) => {
  try {
    const order = await findOrderFor(req.params.id)
    if (order.paymentStatus === 'paid') {
      return res.json({ success: true, order, idempotentReplay: true })
    }
    if (order.paymentStatus === 'refunded') {
      return res.status(409).json({ success: false, message: 'Order is already refunded' })
    }

    const now = new Date()
    const updated = await orderModel.findOneAndUpdate(
      { _id: order._id, paymentStatus: 'pending' },
      {
        $set: { paymentStatus: 'paid', paidAt: now },
        $push: {
          auditTrail: auditEntry({
            action: 'payment',
            from: 'pending',
            to: 'paid',
            actorId: req.admin?.id || req.admin?._id || 'admin',
            actorRole: 'admin',
            note: req.body?.note || 'Marked paid from the admin ledger'
          })
        }
      },
      { new: true }
    )

    if (!updated) {
      const latest = await orderModel.findById(order._id)
      if (latest?.paymentStatus === 'paid') {
        return res.json({ success: true, order: latest, idempotentReplay: true })
      }
      return res.status(409).json({ success: false, message: 'Order changed; refresh and try again' })
    }

    res.json({ success: true, order: updated, idempotentReplay: false })
  } catch (err) {
    res.status(err.statusCode || 500).json({ success: false, message: err.statusCode ? err.message : 'Error marking order paid' })
  }
}

const getRazorpay = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) return null
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  })
}

const adminRefund = async (req, res) => {
  try {
    const order = await findOrderFor(req.params.id)
    if (order.paymentStatus === 'refunded') {
      return res.json({ success: true, order, idempotentReplay: true })
    }
    if (order.paymentStatus !== 'paid') {
      return res.status(409).json({ success: false, message: 'Only paid orders can be refunded' })
    }

    if (order.gateway === 'razorpay') {
      const rp = getRazorpay()
      if (!rp) return res.status(503).json({ success: false, message: 'Razorpay is not configured for refunds' })
      const paymentId = order.gatewayRefs?.paymentId
      if (!paymentId) return res.status(409).json({ success: false, message: 'Order has no gateway payment to refund' })
      await rp.payments.refund(paymentId, {
        amount: Math.round(order.total * 100),
        notes: { orderId: String(order._id), reason: req.body?.reason || 'Admin refund' }
      })
    }

    // A delivered cake cannot be put back on the shelf; anything earlier can.
    const restock = order.status !== 'delivered' && !order.restockedAt
    const now = new Date()
    const user = await userModel
      .findById(order.userId)
      .select('email name emailNotifications')
      .lean()

    const updated = await withTransaction(async (session) => {
      const options = session ? { session } : {}
      const next = await orderModel.findOneAndUpdate(
        { _id: order._id, paymentStatus: 'paid' },
        {
          $set: {
            paymentStatus: 'refunded',
            refundedAt: now,
            ...(restock ? { restockedAt: now } : {})
          },
          $push: {
            auditTrail: auditEntry({
              action: 'refunded',
              from: 'paid',
              to: 'refunded',
              actorId: req.admin?.id || req.admin?._id || 'admin',
              actorRole: 'admin',
              note: req.body?.reason || ''
            })
          }
        },
        { new: true, ...options }
      )

      if (!next) throw httpError(409, 'Order changed; refresh and try again')
      if (restock) await releaseItems(order.items, session)
      if (user?.emailNotifications) {
        await enqueueEmail({
          type: 'order_refund',
          to: user.email,
          dedupeKey: `order-refund:${next._id}`,
          payload: { name: user.name, order: emailOrderSnapshot(next) },
          session
        })
      }
      return next
    })

    res.json({ success: true, order: updated, idempotentReplay: false })
  } catch (err) {
    if (!err.statusCode) console.error('Error refunding order:', err)
    res.status(err.statusCode || 500).json({ success: false, message: err.statusCode ? err.message : 'Error refunding order' })
  }
}

export {
  createOrder,
  myOrders,
  getOrder,
  cancelOrder,
  adminListOrders,
  adminUpdateStatus,
  adminMarkPaid,
  adminRefund
}
