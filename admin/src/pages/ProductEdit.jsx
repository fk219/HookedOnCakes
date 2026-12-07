import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { FiArrowLeft, FiSave, FiUpload, FiX, FiPlus } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { api } from '../lib/api';

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    subCategory: '',
    sizes: {},
    isEggless: false,
    shape: [],
    crumbFlavor: [],
    bestseller: false,
    allergens: ''
  });

  const [existingImages, setExistingImages] = useState([]);
  const [newImageFiles, setNewImageFiles] = useState([]);
  const [newImagePreviews, setNewImagePreviews] = useState([]);
  const [loading, setLoading] = useState(true);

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
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/api/product/single/${id}`);
        if (response.data.success) {
          const prod = response.data.product;
          
          // Normalize sizes map/object
          let sizesObj = {};
          if (prod.sizes) {
            sizesObj = prod.sizes instanceof Map ? Object.fromEntries(prod.sizes) : prod.sizes;
          }

          setFormData({
            name: prod.name || '',
            description: prod.description || '',
            category: prod.category || '',
            subCategory: prod.subCategory || '',
            sizes: sizesObj,
            isEggless: prod.isEggless || false,
            shape: prod.shape || [],
            crumbFlavor: prod.crumbFlavor || [],
            bestseller: prod.bestseller || false,
            allergens: prod.allergens || ''
          });
          setExistingImages(prod.images || []);
        } else {
          toast.error('Failed to load product details');
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        toast.error(err.response?.data?.message || 'Failed to load product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (!loading) {
      gsap.fromTo('.product-edit-card', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.1 }
      );
    }
  }, [loading]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map(file => URL.createObjectURL(file));
    setNewImagePreviews(prev => [...prev, ...previews]);
    setNewImageFiles(prev => [...prev, ...files]);
  };

  const removeExistingImage = (index) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const removeNewImage = (index) => {
    setNewImagePreviews(prev => prev.filter((_, i) => i !== index));
    setNewImageFiles(prev => prev.filter((_, i) => i !== index));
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
    if (existingImages.length === 0 && newImageFiles.length === 0) {
      toast.error('At least one image is required');
      return;
    }
    if (Object.keys(formData.sizes).length === 0) {
      toast.error('At least one size is required');
      return;
    }

    const fd = new FormData();
    fd.append('name', formData.name);
    fd.append('description', formData.description);
    fd.append('category', formData.category);
    fd.append('subCategory', formData.subCategory);
    fd.append('sizes', JSON.stringify(formData.sizes));
    fd.append('isEggless', formData.isEggless);
    formData.shape.forEach(s => fd.append('shape', s));
    formData.crumbFlavor.forEach(c => fd.append('crumbFlavor', c));
    fd.append('bestseller', formData.bestseller);
    fd.append('allergens', formData.allergens);
    
    // Send existing images that were kept
    fd.append('existingImages', JSON.stringify(existingImages));
    
    // Add new images to upload
    newImageFiles.forEach((file, i) => {
      fd.append(`image${i + 1}`, file);
    });

    try {
      const response = await api.put(`/api/product/edit/${id}`, fd);
      if (response.data.success) {
        toast.success('Product updated successfully!');
        navigate('/products');
      } else {
        toast.error(response.data.message || 'Failed to update product');
      }
    } catch (err) {
      console.error('Error updating product:', err);
      toast.error(err.response?.data?.message || 'Failed to update product');
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse motion-reduce:animate-none">
          <div className="h-8 bg-[#EEDCC6]/50 rounded-xl mb-4"></div>
          <div className="h-4 bg-[#EEDCC6]/50 rounded-xl w-1/4 mb-6"></div>
          <div className="bg-white rounded-[2rem] border border-ink/5 shadow-sm p-6 space-y-6">
            <div className="h-12 bg-[#EEDCC6]/30 rounded-xl"></div>
            <div className="h-48 bg-[#EEDCC6]/30 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="product-edit-card flex items-center justify-between bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
        <div className="flex items-center">
          <button
            onClick={() => navigate('/products')}
            className="mr-4 p-2.5 text-ink/60 hover:text-ink hover:bg-mist/50 rounded-xl transition-all duration-300 border border-ink/5 shadow-sm bg-white"
          >
            <FiArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-ink mb-2">
              Edit Product
            </h1>
            <p className="text-ink/60">
              Update product information and settings
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="product-edit-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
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
        <div className="product-edit-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
          <h3 className="text-lg font-bold text-ink mb-4 font-serif">
            Product Images *
          </h3>
          
          <div className="space-y-4">
            <div className="border-2 border-dashed border-ink/10 rounded-[1.5rem] p-6 text-center bg-mist/10">
              <FiUpload className="mx-auto text-accent" size={48} />
              <p className="mt-2 text-sm text-ink/60">
                Click to upload or drag and drop new images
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
            
            {(existingImages.length > 0 || newImagePreviews.length > 0) && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Existing Images */}
                {existingImages.map((image, index) => (
                  <div key={`existing-${index}`} className="relative group border border-ink/5 rounded-xl overflow-hidden shadow-sm">
                    <img
                      src={image}
                      alt={`Product ${index + 1}`}
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-accent text-white text-xs px-2.5 py-1 rounded-full font-bold shadow-sm">Existing</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeExistingImage(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 shadow-md"
                    >
                      <FiX size={14} />
                    </button>
                  </div>
                ))}

                {/* New Images Previews */}
                {newImagePreviews.map((image, index) => (
                  <div key={`new-${index}`} className="relative border border-ink/5 rounded-xl overflow-hidden shadow-sm">
                    <img
                      src={image}
                      alt={`New Product ${index + 1}`}
                      className="w-full h-32 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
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
        <div className="product-edit-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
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
        <div className="product-edit-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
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

        {/* Action Buttons */}
        <div className="product-edit-card flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="px-6 py-3 border border-ink/10 text-ink/70 hover:text-ink hover:bg-mist/30 rounded-xl transition-all duration-300 font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-dark-choco hover:bg-accent text-white font-semibold rounded-xl flex items-center transition-all duration-300 shadow-md shadow-dark-choco/10 hover:shadow-accent/20"
          >
            <FiSave className="mr-2" size={16} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductEdit;