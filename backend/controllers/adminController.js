import orderModel from '../models/orderModel.js';
import productModel from '../models/productModel.js';
import userModel from '../models/userModel.js';
import { listInventory, setStock } from '../services/inventoryService.js';

// Get dashboard analytics
const getDashboardAnalytics = async (req, res) => {
  try {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Total counts
    const totalUsers = await userModel.countDocuments({ role: 'customer' });
    const totalProducts = await productModel.countDocuments({});
    const totalOrders = await orderModel.countDocuments({});
    const openOrders = await orderModel.countDocuments({
      status: { $in: ['placed', 'confirmed', 'baking', 'out_for_delivery'] }
    });
    const refundedOrders = await orderModel.countDocuments({ paymentStatus: 'refunded' });

    // Revenue calculations
    const allOrders = await orderModel.find({ status: { $nin: ['cancelled'] } });
    const totalRevenue = allOrders.reduce((sum, order) => sum + order.total, 0);
    
    // Recent orders (last 30 days)
    const recentOrders = await orderModel.find({ 
      createdAt: { $gte: thirtyDaysAgo },
      status: { $nin: ['cancelled'] }
    });
    const monthlyRevenue = recentOrders.reduce((sum, order) => sum + order.total, 0);

    // Weekly revenue
    const weeklyOrders = await orderModel.find({ 
      createdAt: { $gte: sevenDaysAgo },
      status: { $nin: ['cancelled'] }
    });
    const weeklyRevenue = weeklyOrders.reduce((sum, order) => sum + order.total, 0);

    // Order status breakdown
    const orderStatusBreakdown = await orderModel.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Recent orders with user info
    const recentOrdersList = await orderModel.find({})
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('userId', 'name email');

    // Popular products (by order count)
    const productOrderCounts = {};
    allOrders.forEach(order => {
      order.items.forEach(item => {
        const productId = item.productId.toString();
        productOrderCounts[productId] = (productOrderCounts[productId] || 0) + item.qty;
      });
    });

    const popularProducts = await Promise.all(
      Object.entries(productOrderCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(async ([productId, qty]) => {
          const product = await productModel.findById(productId);
          return product ? { ...product.toObject(), orderCount: qty } : null;
        })
    );

    // Sales trend (last 7 days)
    const salesTrend = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const startOfDay = new Date(date.setHours(0, 0, 0, 0));
      const endOfDay = new Date(date.setHours(23, 59, 59, 999));
      
      const dayOrders = await orderModel.find({
        createdAt: { $gte: startOfDay, $lte: endOfDay },
        status: { $nin: ['cancelled'] }
      });
      
      const dayRevenue = dayOrders.reduce((sum, order) => sum + order.total, 0);
      
      salesTrend.push({
        date: startOfDay.toISOString().split('T')[0],
        revenue: dayRevenue,
        orders: dayOrders.length
      });
    }

    // Category-wise sales
    const categorySales = await orderModel.aggregate([
      { $unwind: '$items' },
      { $lookup: {
          from: 'products',
          localField: 'items.productId',
          foreignField: '_id',
          as: 'product'
        }
      },
      { $unwind: '$product' },
      { $group: {
          _id: '$product.category',
          revenue: { $sum: '$items.unitPrice' },
          count: { $sum: '$items.qty' }
        }
      }
    ]);

    res.json({
      success: true,
      analytics: {
        overview: {
          totalUsers,
          totalProducts,
          totalOrders,
          openOrders,
          refundedOrders,
          totalRevenue: Math.round(totalRevenue),
          monthlyRevenue: Math.round(monthlyRevenue),
          weeklyRevenue: Math.round(weeklyRevenue)
        },
        orderStatusBreakdown,
        recentOrders: recentOrdersList,
        popularProducts: popularProducts.filter(p => p !== null),
        salesTrend,
        categorySales
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching analytics',
      error: error.message
    });
  }
};

// Get user management data
const getUserManagementData = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    
    const query = { role: 'customer' };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const users = await userModel.find(query)
      .select('-password -resetToken -resetTokenExpiry')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await userModel.countDocuments(query);

    // Format users for the frontend dashboard
    const formattedUsers = await Promise.all(users.map(async (user) => {
      const userObj = user.toObject();
      const userOrdersCount = await orderModel.countDocuments({ userId: user._id });
      const joinDate = user.createdAt 
        ? new Date(user.createdAt).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0];

      return {
        ...userObj,
        id: user._id.toString(),
        joinDate,
        status: user.isActive === false ? 'inactive' : 'active',
        totalOrders: userOrdersCount
      };
    }));

    res.json({
      success: true,
      users: formattedUsers,
      totalPages: Math.ceil(count / limit),
      currentPage: Number(page),
      totalUsers: count
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message
    });
  }
};

// Toggle user status (activate/deactivate)
const toggleUserStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const { status, isActive } = req.body;

    let targetActiveState;
    if (isActive !== undefined) {
      targetActiveState = isActive;
    } else if (status !== undefined) {
      targetActiveState = status === 'active';
    } else {
      const currentUser = await userModel.findById(userId);
      targetActiveState = currentUser ? !currentUser.isActive : false;
    }

    const user = await userModel.findByIdAndUpdate(
      userId,
      { isActive: targetActiveState },
      { new: true }
    ).select('-password -resetToken -resetTokenExpiry');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const formattedUser = user.toObject();
    formattedUser.id = user._id.toString();
    formattedUser.status = user.isActive === false ? 'inactive' : 'active';

    res.json({
      success: true,
      message: `User ${targetActiveState ? 'activated' : 'deactivated'} successfully`,
      user: formattedUser
    });
  } catch (error) {
    console.error('Error toggling user status:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating user status',
      error: error.message
    });
  }
};

// List inventory rows for the admin ledger
const getInventory = async (req, res) => {
  try {
    const items = await listInventory(productModel);
    res.json({ success: true, items });
  } catch (error) {
    console.error('Error fetching inventory:', error);
    res.status(500).json({ success: false, message: 'Error fetching inventory' });
  }
};

// Set the stock for one product size
const updateInventory = async (req, res) => {
  try {
    const { productId, size, stock } = req.body;
    if (!productId || !size) {
      return res.status(400).json({ success: false, message: 'productId and size are required' });
    }
    const updated = await setStock(productId, size, stock);
    res.json({
      success: true,
      item: { productId: String(updated.productId), size: updated.size, stock: updated.stock }
    });
  } catch (error) {
    console.error('Error updating inventory:', error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : 'Error updating inventory'
    });
  }
};

export { getDashboardAnalytics, getUserManagementData, toggleUserStatus, getInventory, updateInventory };
