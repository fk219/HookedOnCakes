import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/mongodb.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import connectCloudinary from './config/cloudinary.js';
import orderRouter from './routes/orderRoute.js';
import paymentRouter from './routes/paymentRoute.js';
import adminRouter from './routes/adminRoute.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { ensureDemoCustomer } from './utils/demoAccounts.js';
import productModel from './models/productModel.js';
import { ensureInventoryForAllProducts } from './services/inventoryService.js';
import { startEmailOutboxWorker } from './services/emailOutboxService.js';

// ESM-compatible __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from the first matching real env file.
// Never load .env.example here: it contains placeholders, not credentials.
const envCandidateFiles = ['.env', '.env.local', 'env.txt'];
for (const file of envCandidateFiles) {
  const fullPath = path.resolve(process.cwd(), file);
  if (fs.existsSync(fullPath)) {
    dotenv.config({ path: fullPath });
    break;
  }
}

// App Config
const app = express();
app.set('trust proxy', 1);
const port = process.env.PORT || 5000;
const isTest = process.env.NODE_ENV === 'test' || Boolean(process.env.JEST_WORKER_ID);

if (!isTest) {
  connectDB().then(async () => {
    if (mongoose.connection.readyState !== 1) return;
    try {
      await ensureDemoCustomer();
    } catch (error) {
      console.error(`Demo shopper seed failed: ${error.message}`);
    }
    try {
      await ensureInventoryForAllProducts(productModel);
    } catch (error) {
      console.error(`Inventory sync failed: ${error.message}`);
    }
    try {
      startEmailOutboxWorker();
    } catch (error) {
      console.error(`Email outbox start failed: ${error.message}`);
    }
  });
  connectCloudinary();
}

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(helmet({
  // Allow inline scripts/styles needed by the React apps
  contentSecurityPolicy: false,
}));
app.use(express.json({
  limit: '1mb',
  verify: (req, _res, buffer) => {
    // Razorpay signs the exact bytes it sent. Keep them for the webhook route.
    req.rawBody = Buffer.from(buffer)
  },
}));

const allowedOrigins = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(',').map((origin) => origin.trim()).filter(Boolean)
  : [
      'http://localhost:5173',
      'http://localhost:5174',
      'https://hookedoncakes.furqankhan.dev',
      'https://hookedoncakes-admin.furqankhan.dev',
    ];

app.use(cors({ origin: allowedOrigins }));

app.get('/health', (req, res) => {
  res.status(200).json({
    ok: true,
    service: 'hookedoncakes-api',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    uptimeSeconds: Math.round(process.uptime()),
  });
});

// Rate limiting on all API routes
app.use('/api', apiLimiter);

// DB readiness guard on all API routes
app.use('/api', (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database not connected. Configure MONGO_URI in backend/.env and restart the server.',
    });
  }
  next();
});

// ─── API Endpoints ─────────────────────────────────────────────────────────────
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/order', orderRouter);
app.use('/api/payment', paymentRouter);
app.use('/api/admin', adminRouter);

// ─── Static File Serving ───────────────────────────────────────────────────────
// Paths to compiled frontend build outputs inside backend/public/
const storePublicDir = path.join(__dirname, 'public');
const adminPublicDir = path.join(__dirname, 'public', 'admin');

// Serve static assets for BOTH apps
// Admin's assets are under /admin/assets/... — this serves them automatically
// since adminPublicDir IS inside storePublicDir
app.use(express.static(storePublicDir));

// ─── SPA Wildcard Routes ───────────────────────────────────────────────────────
// IMPORTANT: Admin wildcard MUST come before the storefront wildcard

// Admin panel — serves admin/index.html for any /admin/* path
// This lets React Router handle client-side navigation inside the admin
app.get('/admin', (req, res) => {
  const adminIndex = path.join(adminPublicDir, 'index.html');
  if (fs.existsSync(adminIndex)) {
    return res.sendFile(adminIndex);
  }
  res.status(404).send('Admin panel not built yet. Run: npm run build:admin');
});

app.get('/admin/*', (req, res) => {
  const adminIndex = path.join(adminPublicDir, 'index.html');
  if (fs.existsSync(adminIndex)) {
    return res.sendFile(adminIndex);
  }
  res.status(404).send('Admin panel not built yet. Run: npm run build:admin');
});

// Storefront — serves public/index.html for every other route
// This lets React Router handle all storefront client-side navigation
app.get('*', (req, res) => {
  const storeIndex = path.join(storePublicDir, 'index.html');
  if (fs.existsSync(storeIndex)) {
    return res.sendFile(storeIndex);
  }
  // Fallback if frontend hasn't been built yet (dev mode)
  res.status(200).json({ success: true, message: 'Hooked On Cakes API is running.' });
});

// ─── Error Handling Middleware ─────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);

  if (err.name === 'MulterError') {
    const message = err.code === 'LIMIT_FILE_SIZE'
      ? 'Images must be 5 MB or smaller.'
      : `Upload failed: ${err.message}`;
    return res.status(400).json({ success: false, message });
  }

  if (err.message === 'Only image uploads are allowed.') {
    return res.status(400).json({ success: false, message: err.message });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format',
    });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Duplicate field value entered',
    });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// ─── Start Server ──────────────────────────────────────────────────────────────
if (!isTest) {
  app.listen(port, () => {
    console.log(`✅ Server running at http://localhost:${port}`);
    console.log(`   Storefront → http://localhost:${port}/`);
    console.log(`   Admin Panel → http://localhost:${port}/admin`);
    console.log(`   API        → http://localhost:${port}/api`);
  });
}

export default app;
