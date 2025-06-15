import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';


//App Config
const app = express();
const port = process.env.PORT || 5000;
connectDB();

//Middleware
app.use(express.json());
app.use(cors());

//API Endpoints
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);

//Listener
app.get('/', (req, res) => {
  res.send('Api is working!');
});

app.listen(port, () => {
  console.log(`Your server is running at http://localhost:${port}`);
});