import express from "express"
import { addProduct, listProducts, singleProduct, removeProduct, addReview, getProductReviews, editProduct } from "../controllers/productController.js"
import upload from "../middleware/multer.js";
import adminAuth from "../middleware/adminAuth.js";
import userAuth from "../middleware/userAuth.js";
import { reviewLimiter } from "../middleware/rateLimiter.js";
import { validateReview } from "../middleware/validation.js";

const productRouter = express.Router()

productRouter.post('/add', adminAuth, upload.fields([{name: 'image1', maxCount: 1}, {name: 'image2', maxCount: 1}, {name: 'image3', maxCount: 1}, {name: 'image4', maxCount: 1}]), addProduct);
productRouter.put('/edit/:id', adminAuth, upload.fields([{name: 'image1', maxCount: 1}, {name: 'image2', maxCount: 1}, {name: 'image3', maxCount: 1}, {name: 'image4', maxCount: 1}]), editProduct);
productRouter.get('/single', singleProduct);
productRouter.get('/single/:id', singleProduct);
productRouter.get('/list', listProducts)
productRouter.post('/remove', adminAuth, removeProduct);
productRouter.delete('/remove/:id', adminAuth, removeProduct);

// Review routes
productRouter.post('/:id/reviews', userAuth, reviewLimiter, validateReview, addReview);
productRouter.get('/:id/reviews', getProductReviews);

export default productRouter;

