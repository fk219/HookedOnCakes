import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import 'dotenv/config';
import userModel from '../models/userModel.js';
import connectDB from '../config/mongodb.js';
import { demoCustomer, ensureDemoCustomer } from '../utils/demoAccounts.js';

const seedAdmin = async () => {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME || 'Hooked on Cakes Admin';

    if (!email || !password) {
      throw new Error('Missing ADMIN_EMAIL or ADMIN_PASSWORD');
    }

    // Check if user exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      console.log('User already exists. Updating password...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      existingUser.password = hashedPassword;
      existingUser.role = 'admin'; // Ensure role is admin
      await existingUser.save();
      console.log('Admin user updated successfully');
    } else {
      console.log('Creating new admin user...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const newUser = new userModel({
        name,
        email,
        password: hashedPassword,
        role: 'admin'
      });
      await newUser.save();
      console.log('Admin user created successfully');
    }

    await ensureDemoCustomer();
    console.log(`Demo customer: ${demoCustomer.email}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding accounts:', error);
    process.exit(1);
  }
};

seedAdmin();
