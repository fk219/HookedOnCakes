# Hooked-On-Cakes - Full Stack E-Commerce Application

A full-stack web application for a cake shop with separate admin and frontend interfaces. Built with React, Node.js, and MongoDB.

## 🚀 Features

### Customer Features
- User Authentication (Login/Register/Password Reset)
- Product Browsing with Search & Filters
- Product Reviews & Ratings
- Shopping Cart Management
- Order Placement & Tracking
- User Profile Management
- Payment Integration (Razorpay)
- Email Notifications

### Admin Features
- Admin Dashboard with Analytics
- Product Management (CRUD operations)
- Order Management
- User Management
- Sales Analytics

## 🛠️ Tech Stack

### Frontend
- React 19 with Vite
- React Router DOM
- TailwindCSS
- GSAP Animations
- React Toastify

### Backend
- Node.js & Express
- MongoDB with Mongoose
- JWT Authentication
- Cloudinary (Image Storage)
- Razorpay (Payment Gateway)
- Nodemailer (Email Service)

## 📦 Installation

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account
- Cloudinary account
- Razorpay account

### Backend Setup

```bash
cd backend
npm install

# Create .env file with the following variables:
cp .env.example .env
# Edit .env with your credentials

npm run server
```

### Frontend Setup

```bash
cd frontend
npm install

# Create .env file:
VITE_BACKEND_URL=http://localhost:5000

npm run dev
```

### Admin Panel Setup

```bash
cd admin
npm install
npm run dev
```

## 🔐 Environment Variables

Create a `.env` file in the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
PORT=5000
```

## 📁 Project Structure

```
hooked-on-cakes/
├── backend/
│   ├── config/          # Database configurations
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   └── server.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # React context
│   │   ├── pages/       # Page components
│   │   └── assets/      # Static assets
│   └── public/
├── admin/
│   └── src/
└── README.md
```

## 🚗 API Documentation

See [API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md) for complete API reference.

## 🧪 Testing

```bash
# Run backend tests
cd backend
npm test

# Run frontend tests
cd frontend
npm test
```

## 📊 Deployment Guide

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Developed by FKodelabs
