import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    name: { type: String, required: true},
    email: { type: String, required: true, unique: true},
    dob: {type: String},
    password: { type: String, required: true},
    role: { type: String, default: 'customer' },
    cartData: {type: Object, default: {}},
    // Profile fields
    phone: { type: String },
    address: [{
        name: String,
        phone: String,
        addressLine1: String,
        addressLine2: String,
        city: String,
        state: String,
        pincode: String,
        isDefault: { type: Boolean, default: false }
    }],
    // Password reset fields
    resetToken: { type: String },
    resetTokenExpiry: { type: Date },
    // Profile image
    profileImage: { type: String },
    // Email preferences
    emailNotifications: { type: Boolean, default: true },
    // Active status
    isActive: { type: Boolean, default: true }
}, {minimize: false})

const userModel = mongoose.models.user || mongoose.model('User', userSchema);

export default userModel;

