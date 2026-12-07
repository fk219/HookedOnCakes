import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { assets } from '../assets/assets';
import { 
  FaTrash, 
  FaShoppingCart, 
  FaPlus, 
  FaMinus, 
  FaArrowLeft,
  FaShoppingBasket 
} from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Constants for styles
const STYLES = {
  container: 'py-8',
  titleSection: 'text-2xl mb-3 flex justify-between items-center',
  clearCartButton: 'text-sm text-red-500 hover:text-red-600 transition-colors duration-300 flex items-center gap-2',
  cartItem: 'p-5 grid grid-cols-1 sm:grid-cols-[4fr_2fr_1fr_auto] items-center gap-6 rounded-2xl border border-white/60 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.10)]',
  productInfo: 'flex items-start gap-6',
  productImage: 'w-16 sm:w-20 rounded-2xl object-cover',
  productDetails: 'text-base sm:text-lg font-semibold text-slate-900',
  productOptions: 'text-xs flex items-center gap-1 mt-2 flex-wrap',
  optionTag: 'px-3 py-1 rounded-full border border-slate-200 bg-white/70 text-slate-600',
  quantityWrapper: 'flex items-center gap-2',
  quantityLabel: 'text-sm text-slate-600',
  quantityButton: 'p-1.5 border border-slate-200 rounded-full text-slate-700 hover:bg-cream/60 transition',
  quantityInput: 'border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1 rounded text-center',
  priceWrapper: 'flex items-center gap-2',
  priceLabel: 'text-sm text-slate-600',
  price: 'text-slate-900 font-semibold',
  removeIcon: 'w-4 sm:w-5 cursor-pointer text-red-500 hover:text-red-600 transition',
  checkoutSection: 'flex flex-col md:flex-row md:items-start md:justify-between gap-6 mt-10',
  continueShopping: 'flex items-center justify-center gap-2 rounded-xl border border-dark-choco/30 bg-white/70 px-4 py-2 font-semibold text-dark-choco hover:bg-cream/60 transition',
  checkoutButton: 'w-full rounded-xl bg-dark-choco text-white p-3 font-semibold shadow hover:bg-dark-choco/90 transition flex items-center justify-center gap-2',
  emptyMessage: 'text-center text-gray-500 py-10 text-lg flex flex-col items-center gap-4',
  startShoppingButton: 'mt-4 bg-dark-choco text-white px-6 py-2 rounded-lg shadow-md hover:bg-opacity-90 transition-colors duration-300 flex items-center gap-2',
  loadingSpinner: 'flex justify-center items-center py-10',
  errorMessage: 'text-center text-red-500 py-10 text-lg'
};

const Cart = () => {
  const context = useContext(ShopContext);
  const products = context?.products || [];
  const cartItems = context?.cartItems || {};
  const currency = context?.currency || '₹';
  const updateQuantity = context?.updateQuantity || (() => {});
  const navigate = context?.navigate || (() => {});
  const [cartData, setCartData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Convert cart object into an array
  useEffect(() => {
    setLoading(true);
    try {
      const tempData = Object.entries(cartItems).map(([key, item]) => ({
        compositeKey: key,
        itemId: item.itemId,
        size: item.size,
        quantity: item.qty,
        crumbFlavor: item.crumbFlavor,
        isEggless: item.isEggless,
        shape: item.shape
      }));
      setCartData(tempData);
    } catch (err) {
      console.error('Error in Cart:', err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [cartItems]);

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(
      item.itemId,
      item.isEggless,
      item.size,
      item.crumbFlavor,
      item.shape,
      newQuantity
    );
    toast.success(`Updated quantity to ${newQuantity}`, { autoClose: 2000 });
  };

  const handleRemoveItem = (item) => {
    updateQuantity(
      item.itemId,
      item.isEggless,
      item.size,
      item.crumbFlavor,
      item.shape,
      0
    );
    toast.info('Item removed from cart', { autoClose: 2000 });
  };

  // Improved clear cart function to clear all items at once
  const handleClearCart = () => {
    if (cartData.length === 0) {
      toast.info('Cart is already empty', { autoClose: 2000 });
      return;
    }

    // Clear all items in a single operation
    Object.entries(cartItems).forEach(([key, item]) => {
      updateQuantity(
        item.itemId,
        item.isEggless,
        item.size,
        item.crumbFlavor,
        item.shape,
        0
      );
    });

    toast.info('Cart cleared', { autoClose: 2000 });
  };

  const handleContinueShopping = () => {
    navigate('/shop');
  };

  // Handle loading state
  if (loading) {
    return (
      <div className={STYLES.container}>
        <div className={STYLES.titleSection}>
          <Title text1={'Your'} text2={'CART'} />
        </div>
        <div className={STYLES.loadingSpinner}>
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-dark-choco"></div>
        </div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className={STYLES.container}>
        <div className={STYLES.titleSection}>
          <Title text1={'Your'} text2={'CART'} />
        </div>
        <div className={STYLES.errorMessage}>
          Unable to load cart: {error}
        </div>
      </div>
    );
  }

  // Handle empty cart state
  if (cartData.length === 0) {
    return (
      <div className={STYLES.container}>
        <div className={STYLES.titleSection}>
          <Title text1={'Your'} text2={'CART'} />
        </div>
        <div className={STYLES.emptyMessage}>
          <FaShoppingCart className="text-5xl text-gray-400" />
          <p>Your cart is empty.</p>
          <button
            onClick={() => navigate('/shop')}
            className={STYLES.startShoppingButton}
            aria-label="Start shopping"
          >
            <FaArrowLeft />
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={STYLES.container}>
      <div className={STYLES.titleSection}>
        <Title text1={'Your'} text2={'CART'} />
        <button
          onClick={handleClearCart}
          className={STYLES.clearCartButton}
          aria-label="Clear cart"
        >
          <FaTrash className="text-red-500" />
          Clear Cart
        </button>
      </div>
      <div className="space-y-4">
        {cartData.map((item) => {
          const productData = products.find(
            (product) => product._id === item.itemId
          );
          if (!productData) {
            return null;
          }
          const imageValue = productData.image ?? productData.images;
          const imageUrl = Array.isArray(imageValue)
            ? imageValue[0] || assets.product_placeholder
            : imageValue || assets.product_placeholder;
          const selectedSizePrice =
            productData.sizes?.[item.size]?.price || productData.price || 0;
          const totalPrice = selectedSizePrice * item.quantity;
          return (
            <div
              key={item.compositeKey}
              className={STYLES.cartItem}
            >
              <div className={STYLES.productInfo}>
                <img
                  src={imageUrl}
                  alt={productData.name}
                  className={STYLES.productImage}
                  onError={(e) => {
                    e.currentTarget.src = assets.product_placeholder;
                  }}
                />
                <div>
                  <p className={STYLES.productDetails}>{productData.name}</p>
                  <div className={STYLES.productOptions}>
                    <p className={STYLES.optionTag}>{item.size}</p>
                    <p className={STYLES.optionTag}>{item.crumbFlavor}</p>
                    <p className={STYLES.optionTag}>{item.shape}</p>
                    {item.isEggless && (
                      <p className={STYLES.optionTag}>Eggless</p>
                    )}
                  </div>
                </div>
              </div>
              <div className={STYLES.quantityWrapper}>
                <span className={STYLES.quantityLabel}>Qty:</span>
                <button
                  onClick={() => handleQuantityChange(item, item.quantity - 1)}
                  className={STYLES.quantityButton}
                  aria-label="Decrease quantity"
                >
                  <FaMinus className="w-3 h-3" />
                </button>
                <input
                  className={STYLES.quantityInput}
                  type="text"
                  value={item.quantity}
                  readOnly
                  aria-label="Quantity"
                />
                <button
                  onClick={() => handleQuantityChange(item, item.quantity + 1)}
                  className={STYLES.quantityButton}
                  aria-label="Increase quantity"
                >
                  <FaPlus className="w-3 h-3" />
                </button>
              </div>
              <div className={STYLES.priceWrapper}>
                <span className={STYLES.priceLabel}>Price:</span>
                <p className={STYLES.price}>
                  {currency}
                  {totalPrice}
                </p>
              </div>
              <FaTrash
                onClick={() => handleRemoveItem(item)}
                className={STYLES.removeIcon}
                aria-label={`Remove ${productData.name} from cart`}
              />
            </div>
          );
        })}
      </div>
      <div className={STYLES.checkoutSection}>
        <button
          onClick={handleContinueShopping}
          className={STYLES.continueShopping}
          aria-label="Continue shopping"
        >
          <FaArrowLeft />
          Continue Shopping
        </button>
        <div className="w-full md:w-[450px]">
          <CartTotal />
          <button
            onClick={() => navigate('/place-order')}
            className={STYLES.checkoutButton}
            aria-label="Proceed to checkout"
          >
            <FaShoppingBasket />
            Proceed to Checkout
          </button>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />
    </div>
  );
};

export default Cart;
