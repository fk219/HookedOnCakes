import mongoose from 'mongoose'

const inventorySchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'product', required: true },
    size: { type: String, required: true },
    stock: { type: Number, required: true, default: 20, min: 0 }
  },
  { timestamps: true }
)

inventorySchema.index({ productId: 1, size: 1 }, { unique: true })
inventorySchema.index({ stock: 1 })

const inventoryModel =
  mongoose.models.inventory || mongoose.model('inventory', inventorySchema)

export default inventoryModel
