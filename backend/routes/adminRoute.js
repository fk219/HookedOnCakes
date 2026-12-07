import express from 'express';
import adminAuth from '../middleware/adminAuth.js';
import { getDashboardAnalytics, getUserManagementData, toggleUserStatus, getInventory, updateInventory, getEmailOutbox, retryEmail } from '../controllers/adminController.js';

const adminRouter = express.Router();

// Dashboard analytics
adminRouter.get('/analytics', adminAuth, getDashboardAnalytics);

// User management
adminRouter.get('/users', adminAuth, getUserManagementData);
adminRouter.put('/users/:userId/toggle-status', adminAuth, toggleUserStatus);
adminRouter.patch('/users/:userId/status', adminAuth, toggleUserStatus);

// Inventory
adminRouter.get('/inventory', adminAuth, getInventory);
adminRouter.patch('/inventory', adminAuth, updateInventory);

// Transactional email outbox
adminRouter.get('/emails', adminAuth, getEmailOutbox);
adminRouter.post('/emails/:id/retry', adminAuth, retryEmail);

export default adminRouter;
