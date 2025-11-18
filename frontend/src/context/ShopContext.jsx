import { createContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = '₹';
  const delivery_fee = 100;
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'
    fetch(backendURL + '/api/product/list')
      .then(r => r.json())
      .then(d => {
        if(d && d.success){
          setProducts(d.products)
        }
      })
      .catch(() => {})
  }, []);

  useEffect(() => {
    try{
      const saved = localStorage.getItem('hoc_cart')
      if(saved){
        setCartItems(JSON.parse(saved))
      }
    }catch{}
  }, [])

  useEffect(() => {
    try{
      localStorage.setItem('hoc_cart', JSON.stringify(cartItems))
    }catch{}
  }, [cartItems])

  const addToCart = async (itemId, isEggless, size, crumbFlavor, shape) => {
    // Build an array of missing selections.
    const missingOptions = [];
    if (!size) missingOptions.push('Size');
    if (!crumbFlavor) missingOptions.push("Crumb's Flavor");
    if (!shape) missingOptions.push('Shape');

    // If all options are missing, show a general toast.
    if (missingOptions.length === 3) {
      toast.error('Please Select Your Customisation!');
      return;
    }
    // If one or two options are missing, list them in the same toast.
    else if (missingOptions.length > 0) {
      const missingText = missingOptions.join(' and ');
      toast.error(`Please Select ${missingText}!`);
      return;
    }

    let cartData = structuredClone(cartItems);

    // Create a composite key using all the selectable options.
    const compositeKey = `${itemId}_${isEggless}_${size}_${crumbFlavor}_${shape}`;

    if (cartData[compositeKey]) {
      // If the exact selection exists, increment the quantity.
      cartData[compositeKey].qty += 1;
    } else {
      // Otherwise, create a new entry with this composite key.
      cartData[compositeKey] = {
        itemId,
        isEggless,
        size,
        crumbFlavor,
        shape,
        qty: 1,
      };
    }
    setCartItems(cartData);
  };

  const getCartCount = () => {
    let totalCount = 0;
    // Iterate over each cart entry and sum the qty values.
    for (const key in cartItems) {
      totalCount += cartItems[key].qty;
    }
    return totalCount;
  };

  const updateQuantity = async (
    itemId,
    isEggless,
    size,
    crumbFlavor,
    shape,
    quantity = 0
  ) => {
    let cartData = structuredClone(cartItems);

    // Create a composite key using all the selectable options.
    const compositeKey = `${itemId}_${isEggless}_${size}_${crumbFlavor}_${shape}`;

    if (quantity === 0) {
      // If quantity is 0, remove the item from the cart.
      delete cartData[compositeKey];
    } else {
      // Update the quantity for the existing item.
      if (cartData[compositeKey]) {
        cartData[compositeKey].qty = quantity;
      } else {
        // If the item doesn't exist, create a new entry with the specified quantity.
        cartData[compositeKey] = {
          itemId,
          isEggless,
          size,
          crumbFlavor,
          shape,
          qty: quantity,
        };
      }
    }

    setCartItems(cartData);
  };

  const getCartAmount = () => {
    let totalAmount = 0;

    for (const key in cartItems) {
      const item = cartItems[key];
    const productData = products.find(
        (product) => product._id === item.itemId
      );

      if (productData) {
        const selectedSizePrice =
          productData.sizes?.[item.size]?.price || productData.price || 0;
        totalAmount += selectedSizePrice * item.qty;
      }
    }

    return totalAmount;
  };

  // const getCartAmount = () => {
  //   let totalAmount = 0;

  //   // Iterate over each item in the cart
  //   for (const key in cartItems) {
  //     const item = cartItems[key];
  //     const productData = products.find(
  //       (product) => product._id === item.itemId
  //     );

  //     if (productData) {
  //       // Get the price based on the selected size
  //       const selectedSizePrice =
  //         productData.sizes[item.size]?.price || productData.price;

  //       // Calculate the total amount for this item
  //       totalAmount += selectedSizePrice * item.qty;
  //     }
  //   }

  //   return totalAmount;
  // };

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
