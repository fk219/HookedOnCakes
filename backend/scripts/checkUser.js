import mongoose from 'mongoose';
import 'dotenv/config';
import userModel from '../models/userModel.js';
import connectDB from '../config/mongodb.js';

const checkUser = async () => {
  try {
    await connectDB();
    const email = 'test@test.com';
    const user = await userModel.findOne({ email });
    if (user) {
      console.log('User found:', user.email, user.role);
    } else {
      console.log('User not found');
    }
    process.exit(0);
  } catch (error) {
    console.error('Error checking user:', error);
    process.exit(1);
  }
};

checkUser();
