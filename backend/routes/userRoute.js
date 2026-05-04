import express from 'express';
import { loginUser, registerUser, adminLogin, forgotPassword, resetPassword, getProfile, updateProfile, addAddress, updateAddress, deleteAddress } from '../controllers/userController.js';
import userAuth from '../middleware/userAuth.js';
import { authLimiter, passwordResetLimiter } from '../middleware/rateLimiter.js';

const userRouter = express.Router();

// Public routes with rate limiting
userRouter.post('/login', authLimiter, loginUser);
userRouter.post('/register', authLimiter, registerUser);
userRouter.post('/owner', authLimiter, adminLogin);
userRouter.post('/forgot-password', passwordResetLimiter, forgotPassword);
userRouter.post('/reset-password', resetPassword);

// Protected routes (require authentication)
userRouter.get('/profile', userAuth, getProfile);
userRouter.put('/profile', userAuth, updateProfile);
userRouter.post('/address', userAuth, addAddress);
userRouter.put('/address/:addressId', userAuth, updateAddress);
userRouter.delete('/address/:addressId', userAuth, deleteAddress);

export default userRouter;