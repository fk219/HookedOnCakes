import { v2 as cloudinary } from 'cloudinary';
import mongoose from 'mongoose';
import productModel from '../models/productModel.js';
import crypto from 'crypto';
import { ensureInventoryForProduct, removeInventoryForProduct } from '../services/inventoryService.js';

// Function to add a new product (assuming an admin user is filling all fields)
const addProduct = async (req, res) => {
  try {
    // Extract product data from the request body
    const {
      name,
      description,
      category,
      subCategory,
      sizes, // This should be a JSON string when sent from frontend
      isEggless,
      crumbFlavor,
      shape,
      bestseller,
      allergens,
    } = req.body;

    // Validate and parse sizes
    let parsedSizes;
    try {
      parsedSizes = JSON.parse(sizes);
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: "Invalid sizes format. Must be a valid JSON string"
      });
    }

    // In multer the upload willbe stored in files object with the name image1, image2, image3 and image4
    //If we send  no image and try to access it we will get error hence used "req.file.image1 &&"
    // After this empty image will give undefined (no error)
    const image1 = req.files.image1 && req.files.image1[0]
    const image2 = req.files.image2 && req.files.image2[0]
    const image3 = req.files.image3 && req.files.image3[0]
    const image4 = req.files.image4 && req.files.image4[0]

    //06:37:00 - Imgae Upload Check
    // console.log(name, description, category, subCategory, sizes, isEggless, crumbFlavor, shape, crumbFlavor, bestseller, allergens)
    // console.log(image1, image2, image3, image4)
    
    //Making an array to store all images for uploading it to cloudinary
    //Removing undefined images
    const images = [image1, image2, image3, image4].filter(item => item !== undefined)

    // TEST
    // console.log(name, description, category, subCategory, sizes, crumbFlavor, shape, bestseller, allergens)
    // console.log(images);
    
    //Uploading array of images to cloudinary
    //Images will be having path property form multer 
    let imagesUrl = await Promise.all(
      images.map( async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {resource_type: 'image'})
        //cloudinary return image's url as result.secure_url
        return result.secure_url
      })
    )

    // 06:48:00 - TEST
    // console.log(name, description, category, subCategory, sizes, isEggless, crumbFlavor, shape, crumbFlavor, bestseller, allergens)
    // console.log(imagesUrl);

    // Form Data is Received as String hence converting into required format
    const productData = {
      name,
      description,
      category,
      subCategory,
      // Sizes will be Array (We cannot send direct array as form data)
      //Convert using JSON.stringify into String
      //After getting the String again parse and convert into Array using JSON.parse()
      sizes: parsedSizes,
      shape,
      crumbFlavor,
      bestseller: bestseller === 'true' ? true : false,
      isEggless: isEggless === 'true' || isEggless === true,
      allergens,
      images: imagesUrl,
      date: Date.now(),
    }

    //06:53:52 - TEST
    console.log(productData);

    //Uploading Product Data using productModel in MongoDB
    const product = new productModel(productData);
    await product.save();
    await ensureInventoryForProduct(product);

    res.json({
      success: true,
      message: "Product Added Successfully"
    })

    //TESTING for Product Upload (06:56:00)

  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ success: false, message: "Error adding product", message: error.message });
  }
};

// Function lsitProduct List Products with search and filter
const listProducts = async (req, res) => {
  try{
    const { category, subCategory, minPrice, maxPrice, shape, crumbFlavor, isEggless, bestseller, search, sortBy } = req.query;
    
    // Build filter object
    const filter = {};
    
    if (category) filter.category = category;
    if (subCategory) filter.subCategory = subCategory;
    if (shape) filter.shape = shape;
    if (crumbFlavor) filter.crumbFlavor = crumbFlavor;
    if (isEggless !== undefined) filter.isEggless = isEggless === 'true';
    if (bestseller !== undefined) filter.bestseller = bestseller === 'true';
    
    // Price filter
    if (minPrice || maxPrice) {
      filter['sizes.price'] = {};
      if (minPrice) filter['sizes.price'].$gte = Number(minPrice);
      if (maxPrice) filter['sizes.price'].$lte = Number(maxPrice);
    }
    
    // Search functionality
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { subCategory: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Sorting
    let sortOptions = {};
    if (sortBy) {
      switch(sortBy) {
        case 'price-low':
          sortOptions['sizes.price'] = 1;
          break;
        case 'price-high':
          sortOptions['sizes.price'] = -1;
          break;
        case 'newest':
          sortOptions.date = -1;
          break;
        case 'rating':
          sortOptions.averageRating = -1;
          break;
        default:
          sortOptions.date = -1;
      }
    } else {
      sortOptions.date = -1;
    }
    
    const products = await productModel.find(filter).sort(sortOptions);
    
    res.json({
      success: true,
      count: products.length,
      products
    })

  }catch(error){
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error Listing Products",
      error: error.message
    })
  }
  //07:00:00 - TEST
};


// Function for Removing Products 
const removeProduct = async (req, res) => {
  try{
    const id = req.params.id || req.body.id;
    if(!id){
      return res.status(400).json({ success: false, message: 'Product ID is required' })
    }
    await productModel.findByIdAndDelete(id);
    await removeInventoryForProduct(id);
    res.json({
      success: true,
      message: 'Product Removed'
    })
  }catch(error){
    res.status(500).json({
      success: false,
      message: "Error Deleting the Product",
      error: error.message
    })
  }
};
// 07:02:00 - Test Remove API 

 
// Function Single Products 
const singleProduct = async (req, res) => {
  try{
    const productId = req.body.id || req.params.id || req.query.id;
    
    if (!productId) {
      return res.status(404).json({
        success: false,
        message: "Product ID is Required!"
      });
    }
    
    const product = await productModel.findById(productId);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found"
      });
    }

    res.json({
      success: true,
      product
    });

  } catch(error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error in Fetching Product',
      error: error.message
    });
  }
};
// Test - 07:07:00

// Add product review/rating
const addReview = async (req, res) => {
  try {
    const { productId, rating, review, userName } = req.body;
    
    if (!productId || !rating) {
      return res.status(400).json({
        success: false,
        message: "Product ID and rating are required"
      });
    }
    
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5"
      });
    }
    
    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    
    // Initialize reviews array if it doesn't exist
    if (!product.reviews) {
      product.reviews = [];
    }
    
    // Check if user already reviewed this product
    const existingReview = product.reviews.find(r => r.userId?.toString() === req.userId);
    if (existingReview) {
      // Update existing review
      existingReview.rating = rating;
      existingReview.review = review || '';
      existingReview.userName = userName || existingReview.userName;
      existingReview.date = Date.now();
    } else {
      // Add new review
      product.reviews.push({
        userId: req.userId,
        userName: userName || 'Anonymous',
        rating,
        review: review || '',
        date: Date.now()
      });
    }
    
    // Calculate average rating
    const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
    product.averageRating = Math.round((totalRating / product.reviews.length) * 10) / 10;
    product.numReviews = product.reviews.length;
    
    await product.save();
    
    res.json({
      success: true,
      message: "Review added successfully",
      product
    });
  } catch (error) {
    console.error("Error adding review:", error);
    res.status(500).json({
      success: false,
      message: "Error adding review",
      error: error.message
    });
  }
};

// Get product reviews
const getProductReviews = async (req, res) => {
  try {
    const productId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    
    const product = await productModel.findById(productId).select('reviews averageRating numReviews');
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    
    res.json({
      success: true,
      reviews: product.reviews || [],
      averageRating: product.averageRating || 0,
      numReviews: product.numReviews || 0
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching reviews",
      error: error.message
    });
  }
};

// Function to edit an existing product
const editProduct = async (req, res) => {
  try {
    const productId = req.params.id || req.body.id;
    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Extract product data from the request body
    const {
      name,
      description,
      category,
      subCategory,
      sizes, // JSON string
      isEggless,
      crumbFlavor, // Can be array or string
      shape, // Can be array or string
      bestseller,
      allergens,
      existingImages, // Optional parameter to keep track of existing images to keep
    } = req.body;

    // Validate and parse sizes if provided
    let parsedSizes = product.sizes;
    if (sizes) {
      try {
        parsedSizes = JSON.parse(sizes);
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: "Invalid sizes format. Must be a valid JSON string"
        });
      }
    }

    // Handle image uploads
    // We can have up to 4 images
    const image1 = req.files && req.files.image1 && req.files.image1[0];
    const image2 = req.files && req.files.image2 && req.files.image2[0];
    const image3 = req.files && req.files.image3 && req.files.image3[0];
    const image4 = req.files && req.files.image4 && req.files.image4[0];

    // Upload new images to Cloudinary
    const newImages = [image1, image2, image3, image4].filter(item => item !== undefined);
    let newImagesUrls = [];
    if (newImages.length > 0) {
      newImagesUrls = await Promise.all(
        newImages.map(async (item) => {
          let result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' });
          return result.secure_url;
        })
      );
    }

    // Reconstruct images list:
    let parsedExistingImages = [];
    if (existingImages) {
      try {
        parsedExistingImages = JSON.parse(existingImages);
      } catch (error) {
        if (Array.isArray(existingImages)) {
          parsedExistingImages = existingImages;
        } else if (typeof existingImages === 'string') {
          parsedExistingImages = [existingImages];
        }
      }
    } else {
      parsedExistingImages = product.images || [];
    }

    const finalImages = [...parsedExistingImages, ...newImagesUrls];

    // Update product fields
    if (name !== undefined) product.name = name;
    if (description !== undefined) product.description = description;
    if (category !== undefined) product.category = category;
    if (subCategory !== undefined) product.subCategory = subCategory;
    if (sizes !== undefined) product.sizes = parsedSizes;
    if (isEggless !== undefined) product.isEggless = isEggless === 'true' || isEggless === true;
    if (bestseller !== undefined) product.bestseller = bestseller === 'true' || bestseller === true;
    if (allergens !== undefined) product.allergens = allergens;

    // Handle array fields
    if (shape !== undefined) {
      product.shape = Array.isArray(shape) ? shape : [shape];
    }
    if (crumbFlavor !== undefined) {
      product.crumbFlavor = Array.isArray(crumbFlavor) ? crumbFlavor : [crumbFlavor];
    }

    // Update images list
    product.images = finalImages.slice(0, 4);

    await product.save();
    await ensureInventoryForProduct(product);

    res.json({
      success: true,
      message: "Product Updated Successfully",
      product
    });
  } catch (error) {
    console.error("Error editing product:", error);
    res.status(500).json({ success: false, message: "Error editing product", error: error.message });
  }
};

export { addProduct, listProducts, removeProduct, singleProduct, addReview, getProductReviews, editProduct };
