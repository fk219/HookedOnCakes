import mongoose from 'mongoose'

const emailOutboxSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['welcome', 'order_confirmation', 'order_status', 'order_refund', 'password_reset'],
      required: true
    },
    to: { type: String, required: true },
    dedupeKey: { type: String, required: true, unique: true },
    payload: { type: mongoose.Schema.Types.Mixed, default: {} },
    status: {
      type: String,
      enum: ['pending', 'processing', 'sent', 'failed'],
      default: 'pending',
      index: true
    },
    attempts: { type: Number, default: 0 },
    maxAttempts: { type: Number, default: 5 },
    nextAttemptAt: { type: Date, default: Date.now, index: true },
    lockedAt: { type: Date, default: null },
    lockedBy: { type: String, default: '' },
    lastError: { type: String, default: '' },
    sentAt: { type: Date, default: null },
    expiresAt: { type: Date }
  },
  { timestamps: true }
)

emailOutboxSchema.index({ status: 1, nextAttemptAt: 1 })
emailOutboxSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

const emailOutboxModel =
  mongoose.models.emailOutbox || mongoose.model('emailOutbox', emailOutboxSchema)

export default emailOutboxModel
