import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';

const STYLES = {
  container: 'min-h-screen bg-gray-50 py-8 px-4',
  wrapper: 'max-w-4xl mx-auto',
  title: 'prata-regular text-3xl text-light-choco mb-6',
  backLink: 'text-dark-choco hover:underline mb-4 inline-block',
  section: 'bg-white rounded-lg shadow-md p-6 mb-6',
  sectionTitle: 'text-xl font-semibold text-gray-800 mb-4',
  addressCard: 'border border-gray-200 rounded-lg p-4 mb-3 relative hover:shadow-md transition-shadow',
  defaultBadge: 'bg-green-100 text-green-800 text-xs px-2 py-1 rounded inline-block mb-2',
  button: 'bg-dark-choco text-white px-4 py-2 rounded hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50',
  buttonSecondary: 'bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition-all duration-300',
  buttonDanger: 'bg-red-100 text-red-600 px-4 py-2 rounded hover:bg-red-200 transition-all duration-300',
  buttonSmall: 'text-sm px-3 py-1',
  grid: 'grid grid-cols-1 md:grid-cols-2 gap-4',
  label: 'text-sm font-medium text-gray-700 mb-1 block',
  input: 'w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-dark-choco transition-all duration-300',
  checkbox: 'mr-2',
  actions: 'flex gap-2 mt-3',
  emptyState: 'text-center py-8 text-gray-500'
};

const Addresses = () => {
  const { token } = useContext(ShopContext);
  const navigate = useNavigate();
  const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false
  });

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchAddresses();
  }, [token, navigate]);

  const fetchAddresses = async () => {
    try {
      const response = await fetch(`${backendURL}/api/user/profile`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();

      if (data.success) {
        setAddresses(data.user?.address || []);
      } else {
        toast.error('Failed to load addresses');
      }
    } catch (err) {
      console.error('Error fetching addresses:', err);
      toast.error('Failed to load addresses');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      isDefault: false
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (address) => {
    setFormData({
      name: address.name || '',
      phone: address.phone || '',
      addressLine1: address.addressLine1 || '',
      addressLine2: address.addressLine2 || '',
      city: address.city || '',
      state: address.state || '',
      pincode: address.pincode || '',
      isDefault: address.isDefault || false
    });
    setEditingId(address._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editingId
      ? `${backendURL}/api/user/address/${editingId}`
      : `${backendURL}/api/user/address`;
    const method = editingId ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        toast.success(editingId ? 'Address updated!' : 'Address added!');
        resetForm();
        fetchAddresses();
      } else {
        toast.error(data.message || 'Failed to save address');
      }
    } catch (err) {
      console.error('Error saving address:', err);
      toast.error('Failed to save address');
    }
  };

  const handleDelete = async (addressId) => {
    if (!window.confirm('Are you sure you want to delete this address?')) return;

    try {
      const response = await fetch(`${backendURL}/api/user/address/${addressId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Address deleted');
        fetchAddresses();
      } else {
        toast.error(data.message || 'Failed to delete address');
      }
    } catch (err) {
      console.error('Error deleting address:', err);
      toast.error('Failed to delete address');
    }
  };

  const handleSetDefault = async (addressId) => {
    try {
      const address = addresses.find(a => a._id === addressId);
      if (!address) return;

      const response = await fetch(`${backendURL}/api/user/address/${addressId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ ...address, isDefault: true })
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Default address updated');
        fetchAddresses();
      } else {
        toast.error('Failed to update default address');
      }
    } catch (err) {
      console.error('Error setting default:', err);
      toast.error('Failed to update default address');
    }
  };

  if (loading) {
    return (
      <div className={STYLES.container}>
        <div className={STYLES.wrapper}>
          <p className="text-center text-gray-600">Loading addresses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={STYLES.container}>
      <div className={STYLES.wrapper}>
        <p
          className={STYLES.backLink}
          onClick={() => navigate('/profile')}
        >
          ← Back to Profile
        </p>

        <h1 className={STYLES.title}>Manage Addresses</h1>

        {/* Add/Edit Form */}
        {showForm && (
          <div className={STYLES.section}>
            <h2 className={STYLES.sectionTitle}>
              {editingId ? 'Edit Address' : 'Add New Address'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className={STYLES.grid}>
                <div>
                  <label className={STYLES.label}>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    className={STYLES.input}
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className={STYLES.label}>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    className={STYLES.input}
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className={STYLES.label}>Address Line 1 *</label>
                <input
                  type="text"
                  name="addressLine1"
                  className={STYLES.input}
                  value={formData.addressLine1}
                  onChange={handleInputChange}
                  required
                  placeholder="House/Flat No., Building, Street"
                />
              </div>

              <div className="mt-4">
                <label className={STYLES.label}>Address Line 2</label>
                <input
                  type="text"
                  name="addressLine2"
                  className={STYLES.input}
                  value={formData.addressLine2}
                  onChange={handleInputChange}
                  placeholder="Area, Landmark (optional)"
                />
              </div>

              <div className={`${STYLES.grid} mt-4`}>
                <div>
                  <label className={STYLES.label}>City *</label>
                  <input
                    type="text"
                    name="city"
                    className={STYLES.input}
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className={STYLES.label}>State *</label>
                  <input
                    type="text"
                    name="state"
                    className={STYLES.input}
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className={`${STYLES.grid} mt-4`}>
                <div>
                  <label className={STYLES.label}>Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    className={STYLES.input}
                    value={formData.pincode}
                    onChange={handleInputChange}
                    required
                    pattern="\d{5,6}"
                    placeholder="500001"
                  />
                </div>
                <div className="flex items-center">
                  <label className="flex items-center cursor-pointer mt-6">
                    <input
                      type="checkbox"
                      name="isDefault"
                      className={STYLES.checkbox}
                      checked={formData.isDefault}
                      onChange={handleInputChange}
                    />
                    <span className="text-sm text-gray-700">Set as default address</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button type="submit" className={STYLES.button}>
                  {editingId ? 'Update Address' : 'Save Address'}
                </button>
                <button
                  type="button"
                  className={STYLES.buttonSecondary}
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Address List */}
        <div className={STYLES.section}>
          <div className="flex justify-between items-center mb-4">
            <h2 className={STYLES.sectionTitle}>Saved Addresses</h2>
            {!showForm && (
              <button
                className={STYLES.button}
                onClick={() => setShowForm(true)}
              >
                + Add New Address
              </button>
            )}
          </div>

          {addresses.length > 0 ? (
            addresses.map((address) => (
              <div key={address._id} className={STYLES.addressCard}>
                <div className="flex justify-between items-start">
                  <div>
                    {address.isDefault && (
                      <span className={STYLES.defaultBadge}>Default</span>
                    )}
                    <p className="font-medium text-gray-800">{address.name}</p>
                    <p className="text-sm text-gray-600">{address.phone}</p>
                    <p className="text-sm text-gray-600 mt-2">
                      {address.addressLine1}
                      {address.addressLine2 && `, ${address.addressLine2}`}
                    </p>
                    <p className="text-sm text-gray-600">
                      {address.city}, {address.state} {address.pincode}
                    </p>
                  </div>
                </div>

                <div className={STYLES.actions}>
                  <button
                    className={`${STYLES.buttonSecondary} ${STYLES.buttonSmall}`}
                    onClick={() => handleEdit(address)}
                  >
                    Edit
                  </button>
                  {!address.isDefault && (
                    <button
                      className={`${STYLES.buttonSecondary} ${STYLES.buttonSmall}`}
                      onClick={() => handleSetDefault(address._id)}
                    >
                      Set Default
                    </button>
                  )}
                  <button
                    className={`${STYLES.buttonDanger} ${STYLES.buttonSmall}`}
                    onClick={() => handleDelete(address._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className={STYLES.emptyState}>
              <p>No saved addresses yet.</p>
              {!showForm && (
                <button
                  className={`${STYLES.button} mt-4`}
                  onClick={() => setShowForm(true)}
                >
                  Add Your First Address
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Addresses;
