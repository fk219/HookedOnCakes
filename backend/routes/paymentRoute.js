import express from 'express'
import userAuth from '../middleware/userAuth.js'
import adminAuth from '../middleware/adminAuth.js'
import Razorpay from 'razorpay'
import crypto from 'crypto'
import orderModel from '../models/orderModel.js'

const paymentRouter = express.Router()

const rp = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET ? new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET }) : null

paymentRouter.post('/razorpay/create', userAuth, async (req, res) => {
  try{
    if(!rp) return res.status(500).json({ success: false, message: 'Razorpay not configured' })
    const { orderId } = req.body
    const order = await orderModel.findOne({ _id: orderId, userId: req.userId })
    if(!order) return res.status(404).json({ success: false, message: 'Order not found' })
    const amountPaise = Math.round(order.total * 100)
    const rpOrder = await rp.orders.create({ amount: amountPaise, currency: 'INR', receipt: order._id.toString() })
    await orderModel.findByIdAndUpdate(order._id, { gateway: 'razorpay', gatewayRefs: { orderId: rpOrder.id }, paymentStatus: 'pending' })
    res.json({ success: true, keyId: process.env.RAZORPAY_KEY_ID, rpOrder })
  }catch(err){
    res.status(500).json({ success: false, message: 'Error creating razorpay order' })
  }
})

paymentRouter.post('/razorpay/webhook', async (req, res) => {
  try{
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET
    const signature = req.headers['x-razorpay-signature']
    const body = JSON.stringify(req.body)
    const expected = crypto.createHmac('sha256', secret).update(body).digest('hex')
    if(expected !== signature) return res.status(400).json({ success: false })
    const payload = req.body
    const entity = (payload?.payload?.payment?.entity) || (payload?.payload?.order?.entity)
    const rpOrderId = entity?.order_id || entity?.id
    if(rpOrderId){
      const order = await orderModel.findOne({ 'gatewayRefs.orderId': rpOrderId })
      if(order){
        await orderModel.findByIdAndUpdate(order._id, { paymentStatus: 'paid', status: 'confirmed' })
      }
    }
    res.json({ success: true })
  }catch(err){
    res.status(500).json({ success: false })
  }
})

export default paymentRouter
