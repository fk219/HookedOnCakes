import mongoose from 'mongoose'

const itemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'product', required: true },
  size: { type: String, required: true },
  isEggless: { type: Boolean, default: false },
  crumbFlavor: { type: String },
  shape: { type: String },
  qty: { type: Number, required: true },
  unitPrice: { type: Number, required: true }
}, { _id: false })

const addressSchema = new mongoose.Schema({
  name: String,
  phone: String,
  addressLine1: String,
  addressLine2: String,
  city: String,
  state: String,
  pincode: String
}, { _id: false })

const auditEntrySchema = new mongoose.Schema({
  action: { type: String, required: true },
  from: { type: String, default: '' },
  to: { type: String, default: '' },
  actorId: { type: String, default: '' },
  actorRole: { type: String, default: '' },
  note: { type: String, default: '' },
  at: { type: Date, default: Date.now }
}, { _id: false })

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: { type: [itemSchema], required: true },
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, required: true },
  tax: { type: Number, required: true },
  total: { type: Number, required: true },
  status: { type: String, enum: ['placed','confirmed','baking','out_for_delivery','delivered','cancelled'], default: 'placed' },
  paymentStatus: { type: String, enum: ['pending','paid','failed','refunded'], default: 'pending' },
  gateway: { type: String },
  gatewayRefs: { type: Object },
  paymentMethod: { type: String, required: true },
  address: addressSchema,
  idempotencyKey: { type: String, default: null },
  paidAt: { type: Date, default: null },
  refundedAt: { type: Date, default: null },
  restockedAt: { type: Date, default: null },
  auditTrail: { type: [auditEntrySchema], default: [] }
}, { timestamps: true })

orderSchema.index({ userId: 1, createdAt: -1 })
orderSchema.index({ status: 1, createdAt: -1 })
orderSchema.index({ paymentStatus: 1, createdAt: -1 })
orderSchema.index({ 'gatewayRefs.orderId': 1 }, { sparse: true })
orderSchema.index(
  { userId: 1, idempotencyKey: 1 },
  {
    unique: true,
    partialFilterExpression: { idempotencyKey: { $type: 'string' } },
    name: 'user_order_idempotency'
  }
)

const orderModel = mongoose.models.order || mongoose.model('order', orderSchema)

export default orderModel
