import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import 'dotenv/config';
import productModel from '../models/productModel.js';
import connectDB from '../config/mongodb.js';

const seedProducts = async () => {
  await connectDB();
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY,
  });

  const products = [
    {
      name: "Royal Chocolate Truffle",
      description: "A rich chocolate truffle cake with glossy ganache, chocolate shavings, and gold leaf accents.",
      category: "Cakes",
      subCategory: "Chocolate",
      imagePath: "C:/Users/HP/.gemini/antigravity/brain/f3618eb4-5407-403a-8233-ef4d97ee0489/chocolate_cake_hd_1763577881515.png",
      sizes: {
        "1/2 Kg": { price: 650, portion: 4, weight: "0.5 Kg", serves: "4-6 people" },
        "1 Kg": { price: 1200, portion: 8, weight: "1 Kg", serves: "8-10 people" }
      },
      isEggless: true,
      shape: ["Round", "Heart"],
      crumbFlavor: ["Chocolate"],
      bestseller: true
    },
    {
      name: "Vanilla Berry Bliss",
      description: "Elegant vanilla bean cake topped with fresh strawberries, blueberries, and raspberries.",
      category: "Cakes",
      subCategory: "Vanilla",
      imagePath: "C:/Users/HP/.gemini/antigravity/brain/f3618eb4-5407-403a-8233-ef4d97ee0489/vanilla_berry_cake_hd_1763577888862.png",
      sizes: {
        "1/2 Kg": { price: 600, portion: 4, weight: "0.5 Kg", serves: "4-6 people" },
        "1 Kg": { price: 1100, portion: 8, weight: "1 Kg", serves: "8-10 people" }
      },
      isEggless: false,
      shape: ["Round", "Square"],
      crumbFlavor: ["Vanilla"],
      bestseller: false
    },
    {
      name: "Exotic Fruit Fiesta",
      description: "Colorful fresh fruit cake with kiwi, pineapple, dragon fruit, and glazed cherries.",
      category: "Cakes",
      subCategory: "Fruit",
      imagePath: "C:/Users/HP/.gemini/antigravity/brain/f3618eb4-5407-403a-8233-ef4d97ee0489/fruit_cake_hd_1763577898810.png",
      sizes: {
        "1/2 Kg": { price: 700, portion: 4, weight: "0.5 Kg", serves: "4-6 people" },
        "1 Kg": { price: 1300, portion: 8, weight: "1 Kg", serves: "8-10 people" }
      },
      isEggless: true,
      shape: ["Round"],
      crumbFlavor: ["Vanilla", "Strawberry"],
      bestseller: true
    }
  ];

  try {
    for (const p of products) {
      console.log(`Uploading image for ${p.name}...`);
      const uploadRes = await cloudinary.uploader.upload(p.imagePath, { folder: "hooked-on-cakes" });
      const imageUrl = uploadRes.secure_url;

      const productData = {
        ...p,
        images: [imageUrl],
        sizes: new Map(Object.entries(p.sizes))
      };
      delete productData.imagePath;

      await productModel.create(productData);
      console.log(`Created product: ${p.name}`);
    }
    console.log("Seeding completed!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedProducts();
