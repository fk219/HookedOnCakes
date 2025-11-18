import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import connectCloudinary from './config/cloudinary.js';
import orderRouter from './routes/orderRoute.js';
import paymentRouter from './routes/paymentRoute.js';


//App Config
const app = express();
const port = process.env.PORT || 5000;
connectDB();
connectCloudinary();

//Middleware
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',') : true }));

//API Endpoints
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/order', orderRouter);
app.use('/api/payment', paymentRouter);

//Listener
app.get('/', (req, res) => {
  res.send('Api is working!');
});

app.listen(port, () => {
  console.log(`Your server is running at http://localhost:${port}`);
});
