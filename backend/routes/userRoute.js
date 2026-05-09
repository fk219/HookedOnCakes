import express from 'express';
import { loginUser, registerUser, adminLogin, forgotPassword, resetPassword, getProfile, updateProfile, addAddress, updateAddress, deleteAddress } from '../controllers/userController.js';
import userAuth from '../middleware/userAuth.js';
import { authLimiter, passwordResetLimiter } from '../middleware/rateLimiter.js';
import { validateRegister, validateLogin, validateForgotPassword, validateResetPassword, validateAddress, validateProfileUpdate } from '../middleware/validation.js';

const userRouter = express.Router();

// Public routes with rate limiting and validation
userRouter.post('/login', authLimiter, validateLogin, loginUser);
userRouter.post('/register', authLimiter, validateRegister, registerUser);
userRouter.post('/owner', authLimiter, validateLogin, adminLogin);
userRouter.post('/forgot-password', passwordResetLimiter, validateForgotPassword, forgotPassword);
userRouter.post('/reset-password', validateResetPassword, resetPassword);

// Protected routes (require authentication)
userRouter.get('/profile', userAuth, getProfile);
userRouter.put('/profile', userAuth, validateProfileUpdate, updateProfile);
userRouter.post('/address', userAuth, validateAddress, addAddress);
userRouter.put('/address/:addressId', userAuth, validateAddress, updateAddress);
userRouter.delete('/address/:addressId', userAuth, deleteAddress);

export default userRouter;