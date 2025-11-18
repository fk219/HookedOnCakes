import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { FiUpload, FiX, FiPlus } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ProductAdd = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    images: [],
    category: '',
    subCategory: '',
    sizes: {},
    isEggless: false,
    shape: [],
    crumbFlavor: [],
    bestseller: false,
    allergens: ''
  });

  const [imageFiles, setImageFiles] = useState([])

  const [newSize, setNewSize] = useState({
    weight: '',
    price: '',
    portion: '',
    serves: ''
  });

  const categories = ['Cakes', 'Donuts', 'Brownies'];
  const subCategories = ['Chocolate', 'Vanilla', 'Fruit'];
  const allowedSizes = ['1/2 Kg', '1 Kg', '2 Kg', '5 Kg'];
  const shapes = ['Round', 'Heart', 'Square', 'Ring'];
  const crumbFlavors = ['Chocolate', 'Vanilla', 'Strawberry'];

  useEffect(() => {
    gsap.fromTo('.product-add-card', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map(file => URL.createObjectURL(file));
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...imageUrls]
    }));
    setImageFiles(prev => ([...prev, ...files]))
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
    setImageFiles(prev => prev.filter((_, i) => i !== index))
  };

  const addSize = () => {
    if (newSize.weight && newSize.price && newSize.portion && newSize.serves) {
      setFormData(prev => ({
        ...prev,
        sizes: {
          ...prev.sizes,
          [newSize.weight]: {
            price: parseFloat(newSize.price),
            portion: parseInt(newSize.portion),
            weight: newSize.weight,
            serves: newSize.serves
          }
        }
      }));
      setNewSize({ weight: '', price: '', portion: '', serves: '' });
    }
  };

  const removeSize = (weight) => {
    setFormData(prev => ({
      ...prev,
      sizes: Object.fromEntries(
        Object.entries(prev.sizes).filter(([key]) => key !== weight)
      )
    }));
  };

  const handleArrayFieldToggle = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.images.length === 0) {
      toast.error('At least one image is required');
      return;
    }
    if (Object.keys(formData.sizes).length === 0) {
      toast.error('At least one size is required');
      return;
    }
    const fd = new FormData()
    fd.append('name', formData.name)
    fd.append('description', formData.description)
    fd.append('category', formData.category)
    fd.append('subCategory', formData.subCategory)
    fd.append('sizes', JSON.stringify(formData.sizes))
    fd.append('isEggless', formData.isEggless)
    formData.shape.forEach(s => fd.append('shape', s))
    formData.crumbFlavor.forEach(c => fd.append('crumbFlavor', c))
    fd.append('bestseller', formData.bestseller)
    fd.append('allergens', formData.allergens)
    for(let i=0;i<Math.min(imageFiles.length,4);i++){
      fd.append(`image${i+1}`, imageFiles[i])
    }
    const token = localStorage.getItem('hoc_admin_token') || ''
    const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'
    const res = await fetch(backendURL + '/api/product/add', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: fd
    })
    const data = await res.json()
    if(data && data.success){
      toast.success('Product added successfully!')
      setFormData({
        name: '',
        description: '',
        images: [],
        category: '',
        subCategory: '',
        sizes: {},
        isEggless: false,
        shape: [],
        crumbFlavor: [],
        bestseller: false,
        allergens: ''
      })
      setImageFiles([])
    } else {
      toast.error(data?.message || 'Failed to add product')
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="product-add-card">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Add New Product
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Create a new product for your cake store
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="product-add-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Basic Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Product Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              >
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sub Category
              </label>
              <select
                value={formData.subCategory}
                onChange={(e) => setFormData({...formData, subCategory: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="">Select Sub Category</option>
                {subCategories.map(subCat => (
                  <option key={subCat} value={subCat}>{subCat}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Allergens
              </label>
              <input
                type="text"
                value={formData.allergens}
                onChange={(e) => setFormData({...formData, allergens: e.target.value})}
                placeholder="e.g., Contains nuts, dairy"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              required
            />
          </div>
        </div>

        {/* Images */}
        <div className="product-add-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Product Images *
          </h3>
          
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
              <FiUpload className="mx-auto text-gray-400" size={48} />
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Click to upload or drag and drop images
              </p>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="mt-2 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700"
              >
                Upload Images
              </label>
            </div>
            
            {formData.images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image}
                      alt={`Product ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <FiX size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sizes and Pricing */}
        <div className="product-add-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Sizes & Pricing *
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <select
                value={newSize.weight}
                onChange={(e) => setNewSize({...newSize, weight: e.target.value})}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="">Select Weight</option>
                {allowedSizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
              
              <input
                type="number"
                placeholder="Price"
                value={newSize.price}
                onChange={(e) => setNewSize({...newSize, price: e.target.value})}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              
              <input
                type="number"
                placeholder="Portion"
                value={newSize.portion}
                onChange={(e) => setNewSize({...newSize, portion: e.target.value})}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              
              <input
                type="text"
                placeholder="Serves (e.g., 4-6 people)"
                value={newSize.serves}
                onChange={(e) => setNewSize({...newSize, serves: e.target.value})}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              
              <button
                type="button"
                onClick={addSize}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center"
              >
                <FiPlus size={16} />
              </button>
            </div>
            
            {Object.entries(formData.sizes).length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium text-gray-700 dark:text-gray-300">Added Sizes:</h4>
                {Object.entries(formData.sizes).map(([weight, sizeData]) => (
                  <div key={weight} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {weight} - ${sizeData.price} - {sizeData.portion} portions - Serves {sizeData.serves}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeSize(weight)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FiX size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Product Properties */}
        <div className="product-add-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Product Properties
          </h3>
          
          <div className="space-y-6">
            {/* Shape */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Available Shapes
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {shapes.map(shape => (
                  <label key={shape} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.shape.includes(shape)}
                      onChange={() => handleArrayFieldToggle('shape', shape)}
                      className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{shape}</span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Crumb Flavor */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Crumb Flavors
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {crumbFlavors.map(flavor => (
                  <label key={flavor} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.crumbFlavor.includes(flavor)}
                      onChange={() => handleArrayFieldToggle('crumbFlavor', flavor)}
                      className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{flavor}</span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Checkboxes */}
            <div className="flex flex-wrap gap-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.isEggless}
                  onChange={(e) => setFormData({...formData, isEggless: e.target.checked})}
                  className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Eggless</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.bestseller}
                  onChange={(e) => setFormData({...formData, bestseller: e.target.checked})}
                  className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Bestseller</span>
              </label>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="product-add-card flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductAdd;
