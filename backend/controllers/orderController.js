import mongoose from 'mongoose'
import orderModel from '../models/orderModel.js'
import productModel from '../models/productModel.js'
import userModel from '../models/userModel.js'
import { sendOrderConfirmationEmail, sendOrderStatusUpdateEmail } from '../utils/emailService.js'

const DELIVERY_FEE = 100
const TAX_RATE = 0.0

const createOrder = async (req, res) => {
  try{
    const { items, address, paymentMethod, idempotencyKey } = req.body
    if(!items || !Array.isArray(items) || items.length === 0) return res.status(400).json({ success: false, message: 'Items required' })
    if(!address || typeof address !== 'object') return res.status(400).json({ success: false, message: 'Address required' })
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
    for(const it of items){
      if (!mongoose.Types.ObjectId.isValid(it.productId)) {
        return res.status(400).json({ success: false, message: 'Invalid product' })
      }
      const qty = Number(it.qty ?? 1)
      if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
        return res.status(400).json({ success: false, message: 'Quantity must be between 1 and 20' })
      }
      const p = await productModel.findById(it.productId)
      if(!p) return res.status(400).json({ success: false, message: 'Invalid product' })
      const sizeObj = p.sizes?.get ? p.sizes.get(it.size) : p.sizes?.[it.size]
      if (!sizeObj) {
        return res.status(400).json({ success: false, message: `Unknown size for ${p.name || 'product'}` })
      }
      const unitPrice = Number(sizeObj?.price || p.price || 0)
      if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
        return res.status(400).json({ success: false, message: 'Product has no valid price' })
      }
      populated.push({ productId: p._id, size: it.size, isEggless: !!it.isEggless, crumbFlavor: it.crumbFlavor || '', shape: it.shape || '', qty, unitPrice })
    }
    const subtotal = populated.reduce((s, x) => s + x.unitPrice * x.qty, 0)
    const tax = Math.round(subtotal * TAX_RATE)
    const total = subtotal + DELIVERY_FEE + tax
    
    // Get user for email notification
    const user = await userModel.findById(req.userId)
    
    let order
    try {
      order = await orderModel.create({
        userId: req.userId,
        items: populated,
        subtotal,
        deliveryFee: DELIVERY_FEE,
        tax,
        total,
        address,
        paymentMethod,
        ...(key ? { idempotencyKey: key } : {})
      })
    } catch (error) {
      if (error?.code === 11000 && key) {
        const existing = await orderModel.findOne({ userId: req.userId, idempotencyKey: key }).populate('items.productId')
        if (existing) return res.json({ success: true, order: existing, idempotentReplay: true })
      }
      throw error
    }
    
    // Populate product names in order for email
    const orderWithProducts = await orderModel.findById(order._id).populate('items.productId')
    const replay = false
    
    // Send order confirmation email
    if (user && user.emailNotifications) {
      void sendOrderConfirmationEmail(user.email, orderWithProducts, user.name).catch((emailError) => {
        console.error('Failed to send order confirmation email:', emailError)
      })
    }
    
    res.json({ success: true, order: orderWithProducts, idempotentReplay: replay })
  }catch(err){
    console.error('Error creating order:', err)
    res.status(500).json({ success: false, message: 'Error creating order', error: err.message })
  }
}

const myOrders = async (req, res) => {
  try{
    const orders = await orderModel.find({ userId: req.userId }).sort({ createdAt: -1 })
    res.json({ success: true, orders })
  }catch(err){
    res.status(500).json({ success: false, message: 'Error fetching orders' })
  }
}

const getOrder = async (req, res) => {
  try{
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ success: false, message: 'Not found' })
    }
    const order = await orderModel.findOne({ _id: req.params.id, userId: req.userId })
    if(!order) return res.status(404).json({ success: false, message: 'Not found' })
    res.json({ success: true, order })
  }catch(err){
    res.status(500).json({ success: false, message: 'Error fetching order' })
  }
}

const adminListOrders = async (req, res) => {
  try{
    const orders = await orderModel.find({}).sort({ createdAt: -1 }).populate('userId', 'name email')
    res.json({ success: true, orders })
  }catch(err){
    res.status(500).json({ success: false, message: 'Error listing orders' })
  }
}

const adminUpdateStatus = async (req, res) => {
  try{
    const { status } = req.body
    const allowed = ['placed','confirmed','baking','out_for_delivery','delivered','cancelled']
    if(!allowed.includes(status)) return res.status(400).json({ success: false, message: 'Invalid status' })
    
    const order = await orderModel.findByIdAndUpdate(req.params.id, { status }, { new: true })
    
    // Send status update email
    if (order) {
      const user = await userModel.findById(order.userId)
      if (user && user.emailNotifications) {
        void sendOrderStatusUpdateEmail(user.email, order, status, user.name).catch((emailError) => {
          console.error('Failed to send order status email:', emailError)
        })
      }
    }
    
    res.json({ success: true, order })
  }catch(err){
    console.error('Error updating order status:', err)
    res.status(500).json({ success: false, message: 'Error updating status', error: err.message })
  }
}

export { createOrder, myOrders, getOrder, adminListOrders, adminUpdateStatus }
