import { createContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { products as fallbackProducts } from '../assets/products';
import { assets } from '../assets/assets';

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = '₹';
  const delivery_fee = 100;
  const backendURL = (import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000').replace(/\/$/, '');
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('hoc_user_token') || '';
    } catch {
      return '';
    }
  });
  const [backendStatus, setBackendStatus] = useState('unknown');
  const navigate = useNavigate();

  useEffect(() => {
    const onStorage = () => {
      try {
        setToken(localStorage.getItem('hoc_user_token') || '');
      } catch {
        setToken('');
      }
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener('hoc_auth_changed', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('hoc_auth_changed', onStorage);
    };
  }, []);

  const setAuthToken = (nextToken) => {
    const normalized = typeof nextToken === 'string' ? nextToken : '';
    try {
      if (normalized) {
        localStorage.setItem('hoc_user_token', normalized);
      } else {
        localStorage.removeItem('hoc_user_token');
      }
    } catch {}
    setToken(normalized);
    window.dispatchEvent(new Event('hoc_auth_changed'));
  };

  const normalizeProduct = (p) => {
    const imageArr = Array.isArray(p?.image)
      ? p.image
      : Array.isArray(p?.images)
        ? p.images
        : [];

    const normalizedSizes = p?.sizes && typeof p.sizes === 'object' ? p.sizes : null;
    const derivedPrice = normalizedSizes
      ? Math.min(
          ...Object.values(normalizedSizes)
            .map((s) => (s && typeof s === 'object' ? Number(s.price) : NaN))
            .filter((n) => Number.isFinite(n))
        )
      : NaN;

    return {
      ...p,
      image: imageArr.length ? imageArr : [assets.product_placeholder],
      price: Number.isFinite(Number(p?.price)) ? Number(p.price) : Number.isFinite(derivedPrice) ? derivedPrice : 0,
    };
  };

  const apiFetch = async (pathname, options = {}) => {
    const url = pathname.startsWith('http') ? pathname : `${backendURL}${pathname.startsWith('/') ? '' : '/'}${pathname}`;
    const headers = new Headers(options.headers || {});

    if (token && !headers.has('Authorization') && !headers.has('token')) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    const res = await fetch(url, {
      ...options,
      headers,
    });

    const contentType = res.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const body = isJson ? await res.json().catch(() => null) : await res.text().catch(() => null);

    if (!res.ok) {
      const message =
        (body && typeof body === 'object' && body.message) ||
        (typeof body === 'string' && body) ||
        `Request failed (${res.status})`;
      throw new Error(message);
    }

    return body;
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await apiFetch('/api/product/list');
        if (data && data.success && Array.isArray(data.products)) {
          setProducts(data.products.map(normalizeProduct));
          setBackendStatus('online');
          return;
        }
        throw new Error('Invalid product payload');
      } catch (err) {
        setBackendStatus('offline');
        setProducts(fallbackProducts.map((p) => normalizeProduct(p)));
        toast.warn('Backend unavailable. Showing sample products.');
      }
    };

    loadProducts();
  }, [backendURL]);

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
    backendURL,
    backendStatus,
    token,
    setAuthToken,
    apiFetch,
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
