import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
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
  container: 'border-t pt-14 mt-[9vh] p-4 bg-gray-50 min-h-screen',
  titleSection: 'text-2xl mb-3 flex justify-between items-center',
  clearCartButton: 'text-sm text-red-500 hover:text-red-600 transition-colors duration-300 flex items-center gap-2',
  cartItem: 'm-5 py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_1fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr_0.5fr] items-center gap-6 bg-white rounded-lg shadow-sm',
  productInfo: 'flex items-start gap-6',
  productImage: 'w-16 sm:w-20 rounded-full object-cover',
  productDetails: 'text-base sm:text-lg font-medium text-gray-800',
  productOptions: 'text-xs flex items-center gap-1 mt-2 flex-wrap',
  optionTag: 'px-2 sm:px-3 sm:py-1 border bg-slate-50 rounded-full text-gray-600',
  quantityWrapper: 'flex items-center gap-2',
  quantityLabel: 'text-sm text-gray-600',
  quantityButton: 'p-1 border rounded-full text-gray-600 hover:bg-gray-200 transition-colors duration-300',
  quantityInput: 'border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1 rounded text-center',
  priceWrapper: 'flex items-center gap-2',
  priceLabel: 'text-sm text-gray-600',
  price: 'text-gray-700 font-medium',
  removeIcon: 'w-4 mr-4 sm:w-5 cursor-pointer text-red-500 hover:text-red-600 transition-colors duration-300',
  checkoutSection: 'flex justify-between items-center my-10 flex-col md:flex-row gap-6',
  continueShopping: 'flex items-center gap-2 bg-dark-choco text-white px-4 py-2 rounded-lg shadow-md hover:bg-opacity-90 transition-colors duration-300',
  checkoutButton: 'w-full bg-gradient-to-r from-dark-choco to-black text-white p-3 rounded-lg shadow-md hover:from-dark-choco/90 hover:to-black/90 transition-colors duration-300 flex items-center justify-center gap-2',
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
      <div>
        {cartData.map((item) => {
          const productData = products.find(
            (product) => product._id === item.itemId
          );
          if (!productData) {
            return null;
          }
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
                  src={productData.image || '/fallback-image.jpg'}
                  alt={productData.name}
                  className={STYLES.productImage}
                  onError={(e) => { e.target.src = '/fallback-image.jpg'; }}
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