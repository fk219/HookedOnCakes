import mongoose from 'mongoose';

const AllowedSizes = {
  HALF_KG: "1/2 Kg",
  ONE_KG: "1 Kg",
  TWO_KG: "2 Kg",
  FIVE_KG: "5 Kg",
};

// Define all enums outside the schema for easier maintenance
const AllowedCategories = {
  Cakes: "Cakes",
  Donuts: "Donuts",
  Brownies: "Brownies"
  // Easy to add more categories later
};

const AllowedSubCategories = {
  Chocolate: "Chocolate",
  Vanilla: "Vanilla",
  Fruit: "Fruit"
  // Easy to add more subcategories later
};

const AllowedShapes = {
  Round: "Round",
  Heart: "Heart",
  Square: "Square",
  Ring: "Ring"
};

const AllowedCrumbFlavors = {
  Chocolate: "Chocolate",
  Vanilla: "Vanilla",
  Strawberry: "Strawberry"
};

const sizeSchema = new mongoose.Schema({
  price: { type: Number, required: true },
  portion: { type: Number, required: true },
  weight: { type: String, required: true },
  serves: { type: String, required: true },
}, { _id: false });

// Custom validator to ensure sizes only use allowed keys
function validateSizesKeys(val) {
  const allowedKeys = Object.values(AllowedSizes);
  // Get all keys from the Map
  const keys = Array.from(val.keys());
  // Check if all keys are in the allowed list
  return keys.every(key => allowedKeys.includes(key));
}

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  images: { 
    type: [String], 
    required: true,
    validate: [arrayMinLength, 'At least one image is required']
  },
  category: { 
    type: String, 
    required: true,
    enum: Object.values(AllowedCategories)
  },
  subCategory: { 
    type: String,
    enum: Object.values(AllowedSubCategories)
  },
  sizes: {
    type: Map,
    of: sizeSchema,
    required: true,
    validate: [validateSizesKeys, 'Size keys must be one of the allowed sizes']
  },
  date: { type: Number },
  isEggless: { type: Boolean, default: false },
  // flavour: { type: String },
  shape: {
    type: [String],
    enum: Object.values(AllowedShapes),
  },
  crumbFlavor: {
    type: [String],
    enum: Object.values(AllowedCrumbFlavors),
  },
  bestseller: { type: Boolean, default: false },
  allergens: { type: String }
}, {
  timestamps: true
});

// Custom validator to ensure images array has at least one item
function arrayMinLength(val) {
  return val.length > 0;
}

// Create a Mongoose model named "Product" using the schema
const productModel = mongoose.models.product || mongoose.model('product', productSchema);

// Export the Product model
export default productModel;