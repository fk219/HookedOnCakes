import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import productModel from '../models/productModel.js';
import connectDB from '../config/mongodb.js';
import connectCloudinary from '../config/cloudinary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const seedProducts = async () => {
  try {
    // 1. Connect to Database & Cloudinary
    console.log("Connecting to MongoDB...");
    await connectDB();
    
    console.log("Connecting to Cloudinary...");
    await connectCloudinary();

    // 2. Wipe existing products
    console.log("Wiping existing products...");
    await productModel.deleteMany({});
    console.log("Existing products deleted.");

    const products = [
      {
        name: "Royal Chocolate Truffle",
        description: "A rich chocolate truffle cake with glossy ganache, chocolate shavings, and gold leaf accents. Luxurious and decadent.",
        category: "Cakes",
        subCategory: "Chocolate",
        imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800",
        sizes: {
          "1/2 Kg": { price: 650, portion: 4, weight: "0.5 Kg", serves: "4-6 people" },
          "1 Kg": { price: 1200, portion: 8, weight: "1 Kg", serves: "8-10 people" }
        },
        isEggless: true,
        shape: ["Round", "Heart"],
        crumbFlavor: ["Chocolate"],
        bestseller: true,
        allergens: "Gluten, Milk, Soy"
      },
      {
        name: "Red Velvet Romance",
        description: "A beautiful crimson cake with layers of velvety cocoa crumb and smooth cream cheese frosting, finished with elegant cake crumbs.",
        category: "Cakes",
        subCategory: "Vanilla",
        imageUrl: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&q=80&w=800",
        sizes: {
          "1/2 Kg": { price: 700, portion: 4, weight: "0.5 Kg", serves: "4-6 people" },
          "1 Kg": { price: 1300, portion: 8, weight: "1 Kg", serves: "8-10 people" }
        },
        isEggless: false,
        shape: ["Heart", "Round"],
        crumbFlavor: ["Vanilla", "Chocolate"],
        bestseller: true,
        allergens: "Gluten, Milk, Eggs"
      },
      {
        name: "Exotic Mango Paradise",
        description: "Summertime bliss in every bite. Light vanilla sponge filled with luscious fresh mango compote and frosted with whipped mango cream.",
        category: "Cakes",
        subCategory: "Fruit",
        imageUrl: "https://images.pexels.com/photos/9419867/pexels-photo-9419867.jpeg?auto=compress&cs=tinysrgb&w=800",
        sizes: {
          "1/2 Kg": { price: 680, portion: 4, weight: "0.5 Kg", serves: "4-6 people" },
          "1 Kg": { price: 1250, portion: 8, weight: "1 Kg", serves: "8-10 people" }
        },
        isEggless: true,
        shape: ["Round"],
        crumbFlavor: ["Vanilla"],
        bestseller: false,
        allergens: "Gluten, Milk"
      },
      {
        name: "Golden Glazed Classic",
        description: "Soft, pillowy donut rings dipped in our signature warm vanilla bean glaze. Simple, sweet, and absolutely perfect.",
        category: "Donuts",
        subCategory: "Vanilla",
        imageUrl: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800",
        sizes: {
          "1/2 Kg": { price: 350, portion: 6, weight: "0.5 Kg", serves: "Pack of 6" }
        },
        isEggless: true,
        shape: ["Ring"],
        crumbFlavor: ["Vanilla"],
        bestseller: true,
        allergens: "Gluten, Milk"
      },
      {
        name: "Double Chocolate Oreo Crush",
        description: "Decadent dark chocolate glazed donuts topped with generously crushed Oreo biscuits and a smooth white chocolate drizzle.",
        category: "Donuts",
        subCategory: "Chocolate",
        imageUrl: "https://images.unsplash.com/photo-1612240498936-65f5101365d2?auto=format&fit=crop&q=80&w=800",
        sizes: {
          "1/2 Kg": { price: 400, portion: 6, weight: "0.5 Kg", serves: "Pack of 6" },
          "1 Kg": { price: 750, portion: 12, weight: "1 Kg", serves: "Pack of 12" }
        },
        isEggless: true,
        shape: ["Ring"],
        crumbFlavor: ["Chocolate"],
        bestseller: false,
        allergens: "Gluten, Milk, Soy"
      },
      {
        name: "Pink Sprinkles & Cream",
        description: "Fun and colorful classic donuts dipped in a rich strawberry glaze and covered with bright rainbow sprinkles. Joy in every bite!",
        category: "Donuts",
        subCategory: "Fruit",
        imageUrl: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800",
        sizes: {
          "1/2 Kg": { price: 380, portion: 6, weight: "0.5 Kg", serves: "Pack of 6" }
        },
        isEggless: true,
        shape: ["Ring"],
        crumbFlavor: ["Strawberry"],
        bestseller: true,
        allergens: "Gluten, Milk"
      },
      {
        name: "Salted Caramel Fudge Brownie",
        description: "Fudgy, ultra-dense chocolate brownies marbled with our house-made rich salted caramel sauce and a pinch of flaky sea salt.",
        category: "Brownies",
        subCategory: "Chocolate",
        imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800",
        sizes: {
          "1/2 Kg": { price: 450, portion: 6, weight: "0.5 Kg", serves: "Pack of 6" },
          "1 Kg": { price: 850, portion: 12, weight: "1 Kg", serves: "Pack of 12" }
        },
        isEggless: true,
        shape: ["Square"],
        crumbFlavor: ["Chocolate"],
        bestseller: true,
        allergens: "Gluten, Milk"
      },
      {
        name: "Double Chocolate Walnut Brownie",
        description: "Classic gooey, fudgy brownies loaded with premium dark chocolate chunks and crunchy toasted walnuts.",
        category: "Brownies",
        subCategory: "Chocolate",
        imageUrl: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=800",
        sizes: {
          "1/2 Kg": { price: 420, portion: 6, weight: "0.5 Kg", serves: "Pack of 6" },
          "1 Kg": { price: 800, portion: 12, weight: "1 Kg", serves: "Pack of 12" }
        },
        isEggless: false,
        shape: ["Square"],
        crumbFlavor: ["Chocolate"],
        bestseller: false,
        allergens: "Gluten, Milk, Eggs, Nuts"
      },
      {
        name: "Red Velvet Cream Cheese Swirl",
        description: "Chewy red velvet brownie squares beautifully swirled with a sweet cream cheese layer. A gorgeous dessert table showstopper!",
        category: "Brownies",
        subCategory: "Vanilla",
        imageUrl: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=800",
        sizes: {
          "1/2 Kg": { price: 480, portion: 6, weight: "0.5 Kg", serves: "Pack of 6" }
        },
        isEggless: true,
        shape: ["Square"],
        crumbFlavor: ["Vanilla", "Chocolate"],
        bestseller: true,
        allergens: "Gluten, Milk"
      }
    ];

    for (const p of products) {
      console.log(`Uploading Unsplash image to Cloudinary for ${p.name}...`);
      const uploadRes = await cloudinary.uploader.upload(p.imageUrl, { folder: "hooked-on-cakes" });
      const cloudinaryUrl = uploadRes.secure_url;
      console.log(`Uploaded to Cloudinary: ${cloudinaryUrl}`);

      const productData = {
        ...p,
        images: [cloudinaryUrl],
        sizes: new Map(Object.entries(p.sizes))
      };
      delete productData.imageUrl;

      await productModel.create(productData);
      console.log(`Created product in database: ${p.name}`);
    }

    console.log("Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedProducts();

