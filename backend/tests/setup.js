import mongoose from 'mongoose';
import connectDB from '../config/mongodb.js';
import connectCloudinary from '../config/cloudinary.js';

beforeAll(async () => {
  // Connect to database before starting tests in a worker process
  await connectDB();
  connectCloudinary();
}, 30000);

afterAll(async () => {
  // Disconnect cleanly to prevent Jest active handle hangs
  await mongoose.connection.close();
});
