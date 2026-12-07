import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { FiUpload, FiX, FiPlus } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { api } from '../lib/api';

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
    const response = await api.post('/api/product/add', fd);
    const data = response.data;
    if (data && data.success) {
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
      <div className="product-add-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
        <h1 className="text-2xl font-bold text-ink mb-2">
          Add New Product
        </h1>
        <p className="text-ink/60">
          Create a new product for your cake store
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="product-add-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
          <h3 className="text-lg font-bold text-ink mb-4 font-serif">
            Basic Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-ink/80 mb-2">
                Product Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2.5 border border-ink/10 rounded-xl bg-white text-ink placeholder-ink/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-ink/80 mb-2">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-4 py-2.5 border border-ink/10 rounded-xl bg-white text-ink placeholder-ink/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
                required
              >
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-ink/80 mb-2">
                Sub Category
              </label>
              <select
                value={formData.subCategory}
                onChange={(e) => setFormData({...formData, subCategory: e.target.value})}
                className="w-full px-4 py-2.5 border border-ink/10 rounded-xl bg-white text-ink placeholder-ink/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
              >
                <option value="">Select Sub Category</option>
                {subCategories.map(subCat => (
                  <option key={subCat} value={subCat}>{subCat}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-ink/80 mb-2">
                Allergens
              </label>
              <input
                type="text"
                value={formData.allergens}
                onChange={(e) => setFormData({...formData, allergens: e.target.value})}
                placeholder="e.g., Contains nuts, dairy"
                className="w-full px-4 py-2.5 border border-ink/10 rounded-xl bg-white text-ink placeholder-ink/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
              />
            </div>
          </div>
          
          <div className="mt-6">
            <label className="block text-sm font-medium text-ink/80 mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={4}
              className="w-full px-4 py-2.5 border border-ink/10 rounded-xl bg-white text-ink placeholder-ink/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
              required
            />
          </div>
        </div>

        {/* Images */}
        <div className="product-add-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
          <h3 className="text-lg font-bold text-ink mb-4 font-serif">
            Product Images *
          </h3>
          
          <div className="space-y-4">
            <div className="border-2 border-dashed border-ink/10 rounded-[1.5rem] p-6 text-center bg-mist/10">
              <FiUpload className="mx-auto text-accent" size={48} />
              <p className="mt-2 text-sm text-ink/60">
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
                className="mt-2 inline-block px-5 py-2.5 bg-dark-choco hover:bg-accent text-white font-semibold rounded-xl cursor-pointer transition-colors duration-300 shadow-sm"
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
                      className="w-full h-32 object-cover rounded-xl border border-ink/5"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 shadow-md"
                    >
                      <FiX size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sizes and Pricing */}
        <div className="product-add-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
          <h3 className="text-lg font-bold text-ink mb-4 font-serif">
            Sizes & Pricing *
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <select
                value={newSize.weight}
                onChange={(e) => setNewSize({...newSize, weight: e.target.value})}
                className="px-3 py-2.5 border border-ink/10 rounded-xl bg-white text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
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
                className="px-3 py-2.5 border border-ink/10 rounded-xl bg-white text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
              />
              
              <input
                type="number"
                placeholder="Portion"
                value={newSize.portion}
                onChange={(e) => setNewSize({...newSize, portion: e.target.value})}
                className="px-3 py-2.5 border border-ink/10 rounded-xl bg-white text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
              />
              
              <input
                type="text"
                placeholder="Serves (e.g., 4-6 people)"
                value={newSize.serves}
                onChange={(e) => setNewSize({...newSize, serves: e.target.value})}
                className="px-3 py-2.5 border border-ink/10 rounded-xl bg-white text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
              />
              
              <button
                type="button"
                onClick={addSize}
                className="px-4 py-2.5 bg-accent hover:bg-dark-choco text-white font-semibold rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm"
              >
                <FiPlus size={16} />
              </button>
            </div>
            
            {Object.entries(formData.sizes).length > 0 && (
              <div className="space-y-2">
                <h4 className="font-semibold text-ink/80">Added Sizes:</h4>
                {Object.entries(formData.sizes).map(([weight, sizeData]) => (
                  <div key={weight} className="flex items-center justify-between bg-mist/20 p-3 rounded-xl border border-ink/5">
                    <span className="text-sm text-ink/80 font-medium">
                      {weight} - ₹{sizeData.price} - {sizeData.portion} portions - Serves {sizeData.serves}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeSize(weight)}
                      className="text-red-500 hover:text-red-700 p-1"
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
        <div className="product-add-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
          <h3 className="text-lg font-bold text-ink mb-4 font-serif">
            Product Properties
          </h3>
          
          <div className="space-y-6">
            {/* Shape */}
            <div>
              <label className="block text-sm font-semibold text-ink/80 mb-3">
                Available Shapes
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {shapes.map(shape => (
                  <label key={shape} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.shape.includes(shape)}
                      onChange={() => handleArrayFieldToggle('shape', shape)}
                      className="mr-2 rounded border-ink/20 text-accent focus:ring-accent accent-accent w-4 h-4"
                    />
                    <span className="text-sm font-medium text-ink/80">{shape}</span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Crumb Flavor */}
            <div>
              <label className="block text-sm font-semibold text-ink/80 mb-3">
                Crumb Flavors
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {crumbFlavors.map(flavor => (
                  <label key={flavor} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.crumbFlavor.includes(flavor)}
                      onChange={() => handleArrayFieldToggle('crumbFlavor', flavor)}
                      className="mr-2 rounded border-ink/20 text-accent focus:ring-accent accent-accent w-4 h-4"
                    />
                    <span className="text-sm font-medium text-ink/80">{flavor}</span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Checkboxes */}
            <div className="flex flex-wrap gap-6 pt-2">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isEggless}
                  onChange={(e) => setFormData({...formData, isEggless: e.target.checked})}
                  className="mr-2 rounded border-ink/20 text-accent focus:ring-accent accent-accent w-4 h-4"
                />
                <span className="text-sm font-semibold text-ink/80">Eggless</span>
              </label>
              
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.bestseller}
                  onChange={(e) => setFormData({...formData, bestseller: e.target.checked})}
                  className="mr-2 rounded border-ink/20 text-accent focus:ring-accent accent-accent w-4 h-4"
                />
                <span className="text-sm font-semibold text-ink/80">Bestseller</span>
              </label>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="product-add-card flex justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 bg-dark-choco hover:bg-accent text-white font-semibold rounded-xl transition-all duration-300 shadow-md shadow-dark-choco/10 hover:shadow-accent/20"
          >
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductAdd;
