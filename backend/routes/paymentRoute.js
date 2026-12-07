import express from 'express'
import crypto from 'node:crypto'
import Razorpay from 'razorpay'
import userAuth from '../middleware/userAuth.js'
import orderModel from '../models/orderModel.js'

const paymentRouter = express.Router()

const getRazorpay = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) return null
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  })
}

const safeEqual = (left, right) => {
  const a = Buffer.from(String(left || ''))
  const b = Buffer.from(String(right || ''))
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

paymentRouter.post('/razorpay/create', userAuth, async (req, res) => {
  try {
    const rp = getRazorpay()
    if (!rp) return res.status(503).json({ success: false, message: 'Razorpay not configured' })

    const { orderId } = req.body
    const order = await orderModel.findOne({ _id: orderId, userId: req.userId })
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' })
    if (order.paymentStatus === 'paid') {
      return res.status(409).json({ success: false, message: 'Order is already paid' })
    }

    // A retry must reuse the gateway order instead of creating a second one.
    if (order.gatewayRefs?.orderId) {
      return res.json({
        success: true,
        keyId: process.env.RAZORPAY_KEY_ID,
        rpOrder: { id: order.gatewayRefs.orderId, amount: Math.round(order.total * 100), currency: 'INR' },
        reuse: true
      })
    }

    const amountPaise = Math.round(order.total * 100)
    const rpOrder = await rp.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt: order._id.toString()
    })
    await orderModel.findByIdAndUpdate(order._id, {
      gateway: 'razorpay',
      gatewayRefs: { orderId: rpOrder.id },
      paymentStatus: 'pending'
    })
    res.json({ success: true, keyId: process.env.RAZORPAY_KEY_ID, rpOrder })
  } catch (err) {
    console.error('Razorpay order creation failed:', err.message)
    res.status(502).json({ success: false, message: 'Error creating razorpay order' })
  }
})

paymentRouter.post('/razorpay/verify', userAuth, async (req, res) => {
  try {
    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body
    if (!process.env.RAZORPAY_KEY_SECRET) {
      return res.status(503).json({ success: false, message: 'Razorpay not configured' })
    }
    const expected = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex')
    if (!safeEqual(expected, razorpaySignature)) {
      return res.status(400).json({ success: false, message: 'Invalid payment signature' })
    }

    const order = await orderModel.findOne({ _id: orderId, userId: req.userId })
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' })
    if (order.gatewayRefs?.orderId !== razorpayOrderId) {
      return res.status(400).json({ success: false, message: 'Payment does not match this order' })
    }

    await orderModel.findOneAndUpdate(
      { _id: order._id, paymentStatus: { $in: ['pending', 'failed'] } },
      {
        $set: {
          paymentStatus: 'paid',
          status: 'confirmed',
          paidAt: new Date(),
          'gatewayRefs.paymentId': razorpayPaymentId
        },
        $push: {
          auditTrail: {
            action: 'payment',
            from: order.paymentStatus || 'pending',
            to: 'paid',
            actorId: String(req.userId),
            actorRole: 'customer',
            note: 'Razorpay checkout signature verified',
            at: new Date()
          }
        }
      }
    )
    res.json({ success: true, paid: true })
  } catch (err) {
    console.error('Razorpay verification failed:', err.message)
    res.status(500).json({ success: false, message: 'Error verifying payment' })
  }
})

paymentRouter.post('/razorpay/webhook', async (req, res) => {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET
    const signature = req.headers['x-razorpay-signature']
    if (!secret) return res.status(500).json({ success: false, message: 'Webhook secret not configured' })
    if (!signature) return res.status(400).json({ success: false, message: 'Missing signature' })

    const rawBody = req.rawBody || Buffer.from(JSON.stringify(req.body))
    const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex')
    if (!safeEqual(expected, signature)) {
      return res.status(400).json({ success: false, message: 'Invalid signature' })
    }

    const event = req.body?.event
    const payment = req.body?.payload?.payment?.entity
    const paidOrder = req.body?.payload?.order?.entity

    let gatewayOrderId = null
    let paymentId = null
    let amountPaise = null

    if (event === 'payment.captured' && payment) {
      gatewayOrderId = payment.order_id
      paymentId = payment.id
      amountPaise = payment.amount
      if (payment.status && payment.status !== 'captured') {
        return res.json({ success: true, ignored: 'payment not captured' })
      }
    } else if (event === 'order.paid' && paidOrder) {
      gatewayOrderId = paidOrder.id
      amountPaise = paidOrder.amount_paid ?? paidOrder.amount
    } else {
      return res.json({ success: true, ignored: event || 'unhandled event' })
    }

    if (!gatewayOrderId) return res.json({ success: true, ignored: 'no order reference' })

    const order = await orderModel.findOne({ 'gatewayRefs.orderId': gatewayOrderId })
    if (!order) return res.json({ success: true, ignored: 'unknown order' })

    if (
      Number.isFinite(Number(amountPaise)) &&
      Math.round(Number(order.total) * 100) !== Number(amountPaise)
    ) {
      console.warn(`Razorpay amount mismatch for order ${order._id}`)
      return res.status(400).json({ success: false, message: 'Amount mismatch' })
    }

    if (order.paymentStatus === 'paid') {
      return res.json({ success: true, duplicate: true })
    }

    await orderModel.findOneAndUpdate(
      { _id: order._id, paymentStatus: { $in: ['pending', 'failed'] } },
      {
        $set: {
          paymentStatus: 'paid',
          status: 'confirmed',
          paidAt: new Date(),
          'gatewayRefs.lastEventId': req.body?.event_id || null,
          ...(paymentId ? { 'gatewayRefs.paymentId': paymentId } : {})
        },
        $push: {
          auditTrail: {
            action: 'payment',
            from: order.paymentStatus || 'pending',
            to: 'paid',
            actorId: 'razorpay',
            actorRole: 'gateway',
            note: req.body?.event || 'Razorpay webhook',
            at: new Date()
          }
        }
      }
    )

    res.json({ success: true, paid: true })
  } catch (err) {
    console.error('Razorpay webhook failed:', err.message)
    res.status(500).json({ success: false })
  }
})

export default paymentRouter
