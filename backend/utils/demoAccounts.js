import bcrypt from 'bcryptjs';
import userModel from '../models/userModel.js';

export const demoCustomer = {
  name: 'Demo Shopper',
  email: process.env.DEMO_EMAIL || 'demo@hookedoncakes.example',
  password: process.env.DEMO_PASSWORD || 'CakeDemo123!',
};

export const ensureDemoCustomer = async () => {
  const existing = await userModel.findOne({ email: demoCustomer.email });
  if (existing) return existing;

  const password = await bcrypt.hash(demoCustomer.password, 10);
  const user = await userModel.create({
    name: demoCustomer.name,
    email: demoCustomer.email,
    password,
    role: 'customer',
  });

  console.log(`Demo shopper ready: ${demoCustomer.email}`);
  return user;
};
