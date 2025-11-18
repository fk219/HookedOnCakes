import { v2 as cloudinary } from 'cloudinary';
import productModel from '../models/productModel.js';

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
      allergens,
      images: imagesUrl,
      date: Date.now(),
    }

    //06:53:52 - TEST
    console.log(productData);

    //Uploading Product Data using productModel in MongoDB
    const product = new productModel(productData);
    await product.save();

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

// Function lsitProduct List Products
const listProducts = async (req, res) => {
  try{
    
    const products = await productModel.find({});
    
    res.json({
      success: true,
      products
    })

  }catch(error){
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error Listing Products",
      message: error.message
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

export { addProduct, listProducts, removeProduct, singleProduct };
