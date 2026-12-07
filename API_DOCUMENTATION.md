# API Documentation - Hooked On Cakes E-Commerce

Base URL: `http://localhost:5000/api` (development)  
Production URL: `https://your-api-domain.com/api`

## Table of Contents
- [Authentication](#authentication)
- [Users](#users)
- [Products](#products)
- [Orders](#orders)
- [Admin](#admin)
- [Payment](#payment)

---

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Users

### Register User
**POST** `/user/register`

Register a new customer account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "StrongPass123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

### Login
**POST** `/user/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "StrongPass123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

### Forgot Password
**POST** `/user/forgot-password`

Send password reset email to user.

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "If an account exists with this email, a password reset link has been sent."
}
```

### Reset Password
**POST** `/user/reset-password`

Reset password using token from email.

**Request Body:**
```json
{
  "token": "abc123def456...",
  "newPassword": "NewStrongPass456!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

### Get Profile
**GET** `/user/profile`

Get current user profile information.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "user": {
    "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "dob": "1990-01-01",
    "address": [],
    "emailNotifications": true,
    "role": "customer"
  }
}
```

### Update Profile
**PUT** `/user/profile`

Update user profile information.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "+1234567890",
  "dob": "1990-01-01",
  "emailNotifications": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": { ... }
}
```

### Add Address
**POST** `/user/address`

Add a new address to user's profile.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "Home",
  "phone": "+1234567890",
  "addressLine1": "123 Main St",
  "addressLine2": "Apt 4B",
  "city": "New York",
  "state": "NY",
  "pincode": "10001",
  "isDefault": true
}
```

### Update Address
**PUT** `/user/address/:addressId`

Update an existing address.

**Headers:** `Authorization: Bearer <token>`

### Delete Address
**DELETE** `/user/address/:addressId`

Delete an address from user's profile.

**Headers:** `Authorization: Bearer <token>`

---

## Products

### List Products
**GET** `/product/list`

Get all products with optional filtering and search.

**Query Parameters:**
- `category` - Filter by category (Cake, Donut, Brownie)
- `subCategory` - Filter by subcategory
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `shape` - Filter by cake shape
- `crumbFlavor` - Filter by crumb flavor
- `isEggless` - Filter eggless options (true/false)
- `bestseller` - Filter bestsellers (true/false)
- `search` - Search in name, description, category
- `sortBy` - Sort options: `price-low`, `price-high`, `newest`, `rating`

**Example:**
```
GET /product/list?category=Cake&minPrice=500&maxPrice=2000&sortBy=rating
```

**Response:**
```json
{
  "success": true,
  "count": 15,
  "products": [
    {
      "_id": "...",
      "name": "Chocolate Truffle Cake",
      "description": "...",
      "category": "Cake",
      "sizes": [...],
      "images": [...],
      "averageRating": 4.5,
      "numReviews": 23
    }
  ]
}
```

### Get Single Product
**GET** `/product/single/:id`

Get details of a specific product.

**Response:**
```json
{
  "success": true,
  "product": { ... }
}
```

### Add Product Review
**POST** `/product/:id/reviews`

Add or update a review for a product.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "rating": 5,
  "review": "Amazing cake! Loved it.",
  "userName": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Review added successfully",
  "product": { ... }
}
```

### Get Product Reviews
**GET** `/product/:id/reviews`

Get all reviews for a product.

**Response:**
```json
{
  "success": true,
  "reviews": [...],
  "averageRating": 4.5,
  "numReviews": 23
}
```

---

## Orders

### Create Order
**POST** `/order/create`

Create a new order.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "items": [
    {
      "productId": "64f5a1b2c3d4e5f6g7h8i9j0",
      "size": "1kg",
      "isEggless": false,
      "crumbFlavor": "Chocolate",
      "shape": "Round",
      "qty": 1
    }
  ],
  "address": {
    "name": "John Doe",
    "phone": "+1234567890",
    "addressLine1": "123 Main St",
    "city": "New York",
    "state": "NY",
    "pincode": "10001"
  },
  "paymentMethod": "COD"
}
```

**Response:**
```json
{
  "success": true,
  "order": {
    "_id": "...",
    "userId": "...",
    "items": [...],
    "total": 1500,
    "status": "placed"
  }
}
```

### Get My Orders
**GET** `/order/my`

Get all orders for the authenticated user.

**Headers:** `Authorization: Bearer <token>`

### Get Single Order
**GET** `/order/single/:id`

Get details of a specific order.

**Headers:** `Authorization: Bearer <token>`

---

## Admin

### Dashboard Analytics
**GET** `/admin/analytics`

Get comprehensive dashboard analytics.

**Headers:** `Authorization: Bearer <token>` (admin required)

**Response:**
```json
{
  "success": true,
  "analytics": {
    "overview": {
      "totalUsers": 1250,
      "totalProducts": 45,
      "totalOrders": 890,
      "totalRevenue": 125000,
      "monthlyRevenue": 45000,
      "weeklyRevenue": 12000
    },
    "orderStatusBreakdown": [...],
    "recentOrders": [...],
    "popularProducts": [...],
    "salesTrend": [...],
    "categorySales": [...]
  }
}
```

### Get Users
**GET** `/admin/users`

Get all users with pagination.

**Headers:** `Authorization: Bearer <token>` (admin required)

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search by name or email

### Toggle User Status
**PUT** `/admin/users/:userId/toggle-status`

Activate or deactivate a user account.

**Headers:** `Authorization: Bearer <token>` (admin required)

**Request Body:**
```json
{
  "isActive": false
}
```

---

## Payment

### Create Payment Order
**POST** `/payment/create-order`

Create a Razorpay payment order.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "orderId": "64f5a1b2c3d4e5f6g7h8i9j0"
}
```

### Verify Payment
**POST** `/payment/verify`

Verify Razorpay payment signature.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "razorpay_order_id": "order_abc123",
  "razorpay_payment_id": "pay_def456",
  "razorpay_signature": "ghi789..."
}
```

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Specific error details"] // Optional
}
```

### Common HTTP Status Codes
- `200` - Success
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `429` - Too Many Requests (rate limit exceeded)
- `500` - Internal Server Error

---

## Rate Limiting

- **General API**: 100 requests per 15 minutes per IP
- **Authentication**: 5 attempts per 15 minutes per IP
- **Password Reset**: 3 requests per hour per IP
- **Order Creation**: 10 orders per hour per IP
- **Reviews**: 5 reviews per hour per IP

When rate limited:
```json
{
  "success": false,
  "message": "Too many requests, please try again later"
}
```

---

## Testing

Run tests:
```bash
cd backend
npm test
```

Test coverage:
```bash
npm run test:coverage
```

---

**API Version**: 1.0.0  
**Last Updated**: 2024
