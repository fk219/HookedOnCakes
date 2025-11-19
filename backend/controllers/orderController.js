import orderModel from '../models/orderModel.js'
import productModel from '../models/productModel.js'

const DELIVERY_FEE = 100
const TAX_RATE = 0.0

const createOrder = async (req, res) => {
  try{
    const { items, address, paymentMethod } = req.body
    if(!items || !Array.isArray(items) || items.length === 0) return res.status(400).json({ success: false, message: 'Items required' })
    const populated = []
    for(const it of items){
      const p = await productModel.findById(it.productId)
      if(!p) return res.status(400).json({ success: false, message: 'Invalid product' })
      const sizeObj = p.sizes?.get ? p.sizes.get(it.size) : p.sizes?.[it.size]
      const unitPrice = sizeObj?.price || p.price || 0
      populated.push({ productId: p._id, size: it.size, isEggless: !!it.isEggless, crumbFlavor: it.crumbFlavor || '', shape: it.shape || '', qty: it.qty || 1, unitPrice })
    }
    const subtotal = populated.reduce((s, x) => s + x.unitPrice * x.qty, 0)
    const tax = Math.round(subtotal * TAX_RATE)
    const total = subtotal + DELIVERY_FEE + tax
    const order = await orderModel.create({ userId: req.userId, items: populated, subtotal, deliveryFee: DELIVERY_FEE, tax, total, address, paymentMethod })
    res.json({ success: true, order })
  }catch(err){
    res.status(500).json({ success: false, message: 'Error creating order' })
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
    const order = await orderModel.findOne({ _id: req.params.id, userId: req.userId })
    if(!order) return res.status(404).json({ success: false, message: 'Not found' })
    res.json({ success: true, order })
  }catch(err){
    res.status(500).json({ success: false, message: 'Error fetching order' })
  }
}

const adminListOrders = async (req, res) => {
  try{
    const orders = await orderModel.find({}).sort({ createdAt: -1 })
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
    await orderModel.findByIdAndUpdate(req.params.id, { status })
    res.json({ success: true })
  }catch(err){
    res.status(500).json({ success: false, message: 'Error updating status' })
  }
}

export { createOrder, myOrders, getOrder, adminListOrders, adminUpdateStatus }
