import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';

const STYLES = {
  container: 'py-12 px-4 sm:px-6 lg:px-8',
  wrapper: 'max-w-4xl mx-auto',
  title: 'font-serif text-4xl text-ink mb-8 tracking-tight',
  section: 'bg-white rounded-3xl border border-ink/5 shadow-sm p-8 mb-8',
  sectionHeader: 'flex justify-between items-center mb-6',
  sectionTitle: 'text-2xl font-serif text-ink tracking-tight',
  grid: 'grid grid-cols-1 md:grid-cols-2 gap-6',
  label: 'text-xs font-bold uppercase tracking-widest text-ink/50 mb-2 block',
  input: 'w-full px-4 py-3 border border-ink/10 bg-mist/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-ink/20 transition-all font-light text-ink',
  value: 'text-lg font-light text-ink',
  button: 'bg-ink text-white px-8 py-3 rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm font-medium tracking-wide disabled:opacity-50',
  buttonSecondary: 'bg-white border border-ink/10 text-ink px-6 py-2.5 rounded-full hover:bg-mist/50 transition-all text-sm font-medium',
  addressCard: 'border border-ink/10 rounded-2xl p-6 relative bg-mist/10 hover:bg-mist/30 transition-colors',
  defaultBadge: 'absolute top-6 right-6 bg-ink text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-medium',
  link: 'text-ink/60 hover:text-ink transition-colors cursor-pointer text-sm font-medium uppercase tracking-widest mt-4 inline-block'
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
          <div className={STYLES.sectionHeader}>
            <h2 className={STYLES.sectionTitle}>Personal Information</h2>
            {!editMode && (
              <button
                className={STYLES.buttonSecondary}
                onClick={() => setEditMode(true)}
              >
                Edit Details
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
              <div className="flex items-end gap-3 md:col-span-2 mt-4">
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
                <p className={STYLES.value}>{user?.name || 'Not set'}</p>
              </div>
              <div>
                <label className={STYLES.label}>Email</label>
                <p className={STYLES.value}>{user?.email}</p>
              </div>
              <div>
                <label className={STYLES.label}>Phone</label>
                <p className={STYLES.value}>{user?.phone || 'Not set'}</p>
              </div>
              <div>
                <label className={STYLES.label}>Date of Birth</label>
                <p className={STYLES.value}>{user?.dob || 'Not set'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Saved Addresses */}
        <div className={STYLES.section}>
          <div className={STYLES.sectionHeader}>
            <h2 className={STYLES.sectionTitle}>Saved Addresses</h2>
            <button
              className={STYLES.buttonSecondary}
              onClick={() => navigate('/profile/addresses')}
            >
              Manage
            </button>
          </div>

          {user?.address && user.address.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {user.address.slice(0, 2).map((addr, index) => (
                <div key={index} className={STYLES.addressCard}>
                  {addr.isDefault && (
                    <span className={STYLES.defaultBadge}>Default</span>
                  )}
                  <p className="font-serif text-lg text-ink mb-1">{addr.name}</p>
                  <p className="text-sm font-light text-ink/70 mb-3">{addr.phone}</p>
                  <p className="text-sm font-light text-ink/70 leading-relaxed">
                    {addr.addressLine1}
                    {addr.addressLine2 && <br />}
                    {addr.addressLine2}
                    <br />
                    {addr.city}, {addr.state} {addr.pincode}
                  </p>
                </div>
              ))}
              {user.address.length > 2 && (
                <div className="col-span-full">
                  <p className={STYLES.link} onClick={() => navigate('/profile/addresses')}>
                    View {user.address.length - 2} more addresses →
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-ink/60 font-light">No saved addresses. Add one to speed up checkout!</p>
          )}
        </div>

        {/* Quick Links */}
        <div className={STYLES.section}>
          <h2 className={STYLES.sectionTitle + " mb-6"}>Quick Links</h2>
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
