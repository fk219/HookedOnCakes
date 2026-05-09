import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { FiSearch, FiEdit, FiTrash2, FiEye, FiFilter } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { api } from '../lib/api';

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='800'%20height='600'%20viewBox='0%200%20800%20600'%3E%3Cdefs%3E%3ClinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3E%3Cstop%20offset='0'%20stop-color='%23FDF2F8'/%3E%3Cstop%20offset='1'%20stop-color='%23F1F5F9'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width='800'%20height='600'%20rx='28'%20fill='url(%23g)'/%3E%3Ccircle%20cx='400'%20cy='280'%20r='120'%20fill='%23FFFFFF'/%3E%3Ctext%20x='400'%20y='305'%20text-anchor='middle'%20font-family='ui-sans-serif,system-ui,-apple-system,Segoe%20UI,Roboto'%20font-size='44'%20font-weight='800'%20fill='%230F172A'%3EHOC%3C/text%3E%3Ctext%20x='400'%20y='365'%20text-anchor='middle'%20font-family='ui-sans-serif,system-ui,-apple-system,Segoe%20UI,Roboto'%20font-size='18'%20font-weight='600'%20fill='%23475569'%3EProduct%3C/text%3E%3C/svg%3E";

const ProductList = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Cakes', 'Donuts', 'Brownies'];

  useEffect(() => {
    gsap.fromTo('.product-list-card', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
    const load = async () => {
      try {
        const response = await api.get('/api/product/list');
        const d = response.data;
        if (d && d.success && Array.isArray(d.products)) {
          const list = d.products.map((p) => ({
            id: p._id,
            name: p.name,
            category: p.category,
            subCategory: p.subCategory,
            bestseller: p.bestseller,
            isEggless: p.isEggless,
            images: p.images,
            image: Array.isArray(p?.image)
              ? p.image[0] || PLACEHOLDER_IMAGE
              : Array.isArray(p?.images)
                ? p.images[0] || PLACEHOLDER_IMAGE
                : typeof p?.image === 'string' && p.image
                  ? p.image
                  : typeof p?.images === 'string' && p.images
                    ? p.images
                    : PLACEHOLDER_IMAGE,
            sizes: p.sizes,
            status: 'active'
          }));
          setProducts(list);
        }
      } catch {}
    };
    load();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !filterCategory || product.category === filterCategory;
    const matchesStatus = !filterStatus || product.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    const response = await api.delete(`/api/product/remove/${productId}`);
    const data = response.data;
    if (data && data.success) {
      setProducts(products.filter(product => product.id !== productId));
      toast.success('Product deleted successfully');
    } else {
      toast.error(data?.message || 'Failed to delete product')
    }
  };

  const handleEditProduct = (productId) => {
    navigate(`/products/edit/${productId}`);
  };

  const toggleProductStatus = (productId) => {
    setProducts(products.map(product => 
      product.id === productId 
        ? { ...product, status: product.status === 'active' ? 'inactive' : 'active' }
        : product
    ));
    toast.success('Product status updated');
  };

  const getBadgeColor = (type, value) => {
    if (type === 'status') {
      return value === 'active'
        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    }
    if (type === 'bestseller') {
      return value
        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
        : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
    if (type === 'eggless') {
      return value
        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
        : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="product-list-card flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Product Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage all your products and their information
          </p>
        </div>
        <button
          onClick={() => navigate('/products/add')}
          className="mt-4 sm:mt-0 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add New Product
        </button>
      </div>

      {/* Search and Filters */}
      <div className="product-list-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center"
          >
            <FiFilter className="mr-2" size={16} />
            Filters
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-list-card bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER_IMAGE;
                }}
              />
              <div className="absolute top-2 right-2 flex gap-2">
                {product.bestseller && (
                  <span className="px-2 py-1 bg-yellow-500 text-white text-xs font-medium rounded">
                    Bestseller
                  </span>
                )}
                {product.isEggless && (
                  <span className="px-2 py-1 bg-green-500 text-white text-xs font-medium rounded">
                    Eggless
                  </span>
                )}
              </div>
              <div className="absolute top-2 left-2">
                <span className={`px-2 py-1 text-xs font-medium rounded ${getBadgeColor('status', product.status)}`}>
                  {product.status}
                </span>
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                {product.name}
              </h3>
              
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {product.category} • {product.subCategory}
                </span>
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  {(() => {
                    const sizes = product.sizes || {}
                    const prices = Object.values(sizes).map(s => s.price)
                    if(prices.length === 0) return ''
                    const min = Math.min(...prices)
                    return `₹${min}`
                  })()}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEditProduct(product.id)}
                    className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                    title="Edit Product"
                  >
                    <FiEdit size={16} />
                  </button>
                  
                  <button
                    onClick={() => toggleProductStatus(product.id)}
                    className="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded"
                    title="View Product"
                  >
                    <FiEye size={16} />
                  </button>
                  
                  <button
                    onClick={() => handleDeleteProduct(product.id)}
                    className="p-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                    title="Delete Product"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
                
                <button
                  onClick={() => toggleProductStatus(product.id)}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                    product.status === 'active'
                      ? 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900 dark:text-red-200'
                      : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900 dark:text-green-200'
                  }`}
                >
                  {product.status === 'active' ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="product-list-card text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            No products found matching your criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductList;
