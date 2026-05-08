import express from 'express'
import userAuth from '../middleware/userAuth.js'
import adminAuth from '../middleware/adminAuth.js'
import { createOrder, myOrders, getOrder, adminListOrders, adminUpdateStatus } from '../controllers/orderController.js'
import { orderLimiter } from '../middleware/rateLimiter.js'
import { validateCreateOrder, validateOrderStatus } from '../middleware/validation.js'

const orderRouter = express.Router()

orderRouter.post('/create', userAuth, orderLimiter, validateCreateOrder, createOrder)
orderRouter.get('/my', userAuth, myOrders)
orderRouter.get('/single/:id', userAuth, getOrder)

orderRouter.get('/admin/list', adminAuth, adminListOrders)
orderRouter.patch('/admin/:id/status', adminAuth, validateOrderStatus, adminUpdateStatus)

export default orderRouter
