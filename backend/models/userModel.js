import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    name: { type: String, required: true},
    email: { type: String, required: true, unique: true},
    dob: {type: String},
    password: { type: String, required: true},
    role: { type: String, default: 'customer' },
    cartData: {type: Object, default: {}}
}, {minimize: false})

const userModel = mongoose.models.user || mongoose.model('User', userSchema);

export default userModel;

