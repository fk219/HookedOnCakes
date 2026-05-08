import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';

const STYLES = {
  container: 'min-h-screen bg-gray-50 py-8 px-4',
  wrapper: 'max-w-4xl mx-auto',
  title: 'prata-regular text-3xl text-light-choco mb-6',
  section: 'bg-white rounded-lg shadow-md p-6 mb-6',
  sectionTitle: 'text-xl font-semibold text-gray-800 mb-4 border-b pb-2',
  grid: 'grid grid-cols-1 md:grid-cols-2 gap-4',
  label: 'text-sm font-medium text-gray-700 mb-1 block',
  input: 'w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-dark-choco transition-all duration-300',
  button: 'bg-dark-choco text-white px-6 py-2 rounded hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50',
  buttonSecondary: 'bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition-all duration-300',
  addressCard: 'border border-gray-200 rounded-lg p-4 mb-3 relative',
  defaultBadge: 'bg-green-100 text-green-800 text-xs px-2 py-1 rounded',
  link: 'text-dark-choco hover:underline cursor-pointer text-sm'
};

const Profile = () => {
  const { token } = useContext(ShopContext);
  const navigate = useNavigate();
  const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    dob: ''
  });

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchProfile();
  }, [token, navigate]);

  const fetchProfile = async () => {
    try {
      const response = await fetch(`${backendURL}/api/user/profile`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        setFormData({
          name: data.user.name || '',
          phone: data.user.phone || '',
          dob: data.user.dob || ''
        });
      } else {
        toast.error('Failed to load profile');
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const response = await fetch(`${backendURL}/api/user/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        setEditMode(false);
        toast.success('Profile updated successfully!');
      } else {
        toast.error(data.message || 'Failed to update profile');
      }
    } catch (err) {
      console.error('Error updating profile:', err);
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className={STYLES.container}>
        <div className={STYLES.wrapper}>
          <p className="text-center text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={STYLES.container}>
      <div className={STYLES.wrapper}>
        <h1 className={STYLES.title}>My Profile</h1>

        {/* Profile Information */}
        <div className={STYLES.section}>
          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <h2 className={STYLES.sectionTitle}>Personal Information</h2>
            {!editMode && (
              <button
                className={STYLES.buttonSecondary}
                onClick={() => setEditMode(true)}
              >
                Edit
              </button>
            )}
          </div>

          {editMode ? (
            <div className={STYLES.grid}>
              <div>
                <label className={STYLES.label}>Name</label>
                <input
                  type="text"
                  name="name"
                  className={STYLES.input}
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className={STYLES.label}>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  className={STYLES.input}
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className={STYLES.label}>Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  className={STYLES.input}
                  value={formData.dob}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex items-end gap-2">
                <button
                  className={STYLES.button}
                  onClick={handleSaveProfile}
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  className={STYLES.buttonSecondary}
                  onClick={() => {
                    setEditMode(false);
                    setFormData({
                      name: user.name || '',
                      phone: user.phone || '',
                      dob: user.dob || ''
                    });
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className={STYLES.grid}>
              <div>
                <label className={STYLES.label}>Name</label>
                <p className="text-gray-800">{user?.name || 'Not set'}</p>
              </div>
              <div>
                <label className={STYLES.label}>Email</label>
                <p className="text-gray-800">{user?.email}</p>
              </div>
              <div>
                <label className={STYLES.label}>Phone</label>
                <p className="text-gray-800">{user?.phone || 'Not set'}</p>
              </div>
              <div>
                <label className={STYLES.label}>Date of Birth</label>
                <p className="text-gray-800">{user?.dob || 'Not set'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Saved Addresses */}
        <div className={STYLES.section}>
          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <h2 className={STYLES.sectionTitle}>Saved Addresses</h2>
            <button
              className={STYLES.button}
              onClick={() => navigate('/profile/addresses')}
            >
              Manage Addresses
            </button>
          </div>

          {user?.address && user.address.length > 0 ? (
            <div>
              {user.address.slice(0, 2).map((addr, index) => (
                <div key={index} className={STYLES.addressCard}>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{addr.name}</p>
                      <p className="text-sm text-gray-600">{addr.phone}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {addr.addressLine1}
                        {addr.addressLine2 && `, ${addr.addressLine2}`}
                      </p>
                      <p className="text-sm text-gray-600">
                        {addr.city}, {addr.state} {addr.pincode}
                      </p>
                    </div>
                    {addr.isDefault && (
                      <span className={STYLES.defaultBadge}>Default</span>
                    )}
                  </div>
                </div>
              ))}
              {user.address.length > 2 && (
                <p className={STYLES.link} onClick={() => navigate('/profile/addresses')}>
                  + {user.address.length - 2} more addresses
                </p>
              )}
            </div>
          ) : (
            <p className="text-gray-600">No saved addresses. Add one to speed up checkout!</p>
          )}
        </div>

        {/* Quick Links */}
        <div className={STYLES.section}>
          <h2 className={STYLES.sectionTitle}>Quick Links</h2>
          <div className="flex flex-wrap gap-4">
            <button
              className={STYLES.buttonSecondary}
              onClick={() => navigate('/orders')}
            >
              My Orders
            </button>
            <button
              className={STYLES.buttonSecondary}
              onClick={() => navigate('/cart')}
            >
              My Cart
            </button>
            <button
              className={STYLES.buttonSecondary}
              onClick={() => navigate('/shop')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
