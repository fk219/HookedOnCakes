import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { FiPlus, FiSearch, FiEdit, FiTrash2, FiMail, FiPhone } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { api } from '../lib/api';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'customer',
    status: 'active'
  });

  // Fetch users from API
  const fetchUsers = async () => {
    try {
      const response = await api.get('/api/admin/users');

      if (response.data.success) {
        setUsers(response.data.users || []);
      } else {
        setError('Failed to fetch users');
      }
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(err.response?.data?.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    gsap.fromTo('.user-management-card', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    );
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Toggle user status
  const toggleUserStatus = async (userId, currentStatus) => {
    try {
      const response = await api.patch(`/api/admin/users/${userId}/status`, {
        status: currentStatus === 'active' ? 'inactive' : 'active'
      });

      if (response.data.success) {
        // Update local state
        setUsers(users.map(user => 
          user._id === userId 
            ? { ...user, status: currentStatus === 'active' ? 'inactive' : 'active' }
            : user
        ));
        toast.success(`User ${currentStatus === 'active' ? 'deactivated' : 'activated'} successfully`);
      } else {
        toast.error('Failed to update user status');
      }
    } catch (err) {
      console.error('Error updating user status:', err);
      toast.error(err.response?.data?.message || 'Failed to update user status');
    }
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'customer',
      status: 'active'
    });
    setShowModal(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status
    });
    setShowModal(true);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
      toast.success('User deleted successfully');
    }
  };

  // Handle checkbox selection
  const handleSelectUser = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  // Handle select all
  const handleSelectAll = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(user => user._id || user.id));
    }
  };

  // Bulk actions
  const handleBulkDeactivate = async () => {
    if (window.confirm(`Are you sure you want to deactivate ${selectedUsers.length} users?`)) {
      try {
        // Update local state immediately for better UX
        setUsers(users.map(user => 
          selectedUsers.includes(user._id || user.id)
            ? { ...user, status: 'inactive' }
            : user
        ));
        
        toast.success(`${selectedUsers.length} users deactivated`);
        setSelectedUsers([]);
        setShowBulkActions(false);
      } catch (err) {
        toast.error('Failed to deactivate users');
      }
    }
  };

  const handleBulkActivate = async () => {
    if (window.confirm(`Are you sure you want to activate ${selectedUsers.length} users?`)) {
      try {
        // Update local state immediately for better UX
        setUsers(users.map(user => 
          selectedUsers.includes(user._id || user.id)
            ? { ...user, status: 'active' }
            : user
        ));
        
        toast.success(`${selectedUsers.length} users activated`);
        setSelectedUsers([]);
        setShowBulkActions(false);
      } catch (err) {
        toast.error('Failed to activate users');
      }
    }
  };

  // Update showBulkActions when selection changes
  useEffect(() => {
    setShowBulkActions(selectedUsers.length > 0);
  }, [selectedUsers]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      setUsers(users.map(user => 
        user.id === editingUser.id 
          ? { ...user, ...formData }
          : user
      ));
      toast.success('User updated successfully');
    } else {
      const newUser = {
        ...formData,
        id: Date.now(),
        joinDate: new Date().toISOString().split('T')[0],
        totalOrders: 0
      };
      setUsers([...users, newUser]);
      toast.success('User added successfully');
    }
    setShowModal(false);
  };

  const getRoleColor = (role) => {
    return role === 'admin' 
      ? 'bg-purple-50 text-purple-700 border border-purple-100/50'
      : 'bg-indigo-50 text-indigo-700 border border-indigo-100/50';
  };

  const getStatusColor = (status) => {
    return status === 'active'
      ? 'bg-[#EAF2EE] text-[#15803D] border border-[#D1E7DD]'
      : 'bg-rose-50 text-rose-700 border border-rose-200/50';
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-[2rem] border border-ink/5 shadow-sm p-6 animate-pulse">
          <div className="h-8 bg-mist/50 rounded-lg w-1/3 mb-4"></div>
          <div className="h-4 bg-mist/30 rounded-lg w-1/4 mb-2"></div>
        </div>
        <div className="bg-white rounded-[2rem] border border-ink/5 shadow-sm overflow-hidden animate-pulse">
          <div className="h-12 bg-mist/40 w-full mb-4"></div>
          <div className="p-6 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 bg-mist/20 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 max-w-md mx-auto">
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center shadow-sm">
          <h3 className="text-rose-800 font-bold text-lg font-serif">Error Loading Users</h3>
          <p className="text-rose-600 mt-2 text-sm">{error}</p>
          <button 
            onClick={fetchUsers}
            className="mt-4 px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl transition-colors shadow-md shadow-rose-600/10"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="user-management-card flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
        <div>
          <h1 className="text-2xl font-bold text-ink mb-2 font-serif">
            User Management
          </h1>
          <p className="text-ink/60">
            Manage all users and their permissions
          </p>
        </div>
        <button
          onClick={handleAddUser}
          className="mt-4 sm:mt-0 px-6 py-2.5 bg-dark-choco hover:bg-accent text-white font-semibold rounded-xl transition-all duration-300 shadow-md shadow-dark-choco/10 hover:shadow-accent/20 flex items-center justify-center"
        >
          <FiPlus className="mr-2" size={16} />
          Add User
        </button>
      </div>

      {/* Bulk Actions */}
      {showBulkActions && (
        <div className="user-management-card bg-accent/10 border border-accent/20 rounded-[1.5rem] p-4 text-ink font-medium shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-sm text-dark-choco font-semibold">
              {selectedUsers.length} user{selectedUsers.length !== 1 ? 's' : ''} selected
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleBulkActivate}
                className="px-4 py-2 bg-[#EAF2EE] text-[#15803D] hover:bg-[#D1E7DD] border border-[#D1E7DD] text-sm font-semibold rounded-xl transition-colors shadow-sm"
              >
                Activate All
              </button>
              <button
                onClick={handleBulkDeactivate}
                className="px-4 py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200/50 text-sm font-semibold rounded-xl transition-colors shadow-sm"
              >
                Deactivate All
              </button>
              <button
                onClick={() => setSelectedUsers([])}
                className="px-4 py-2 bg-mist text-ink/75 hover:bg-[#FAF8F5] border border-ink/10 text-sm font-semibold rounded-xl transition-colors shadow-sm"
              >
                Clear Selection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="user-management-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-ink/40" />
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-ink/10 rounded-xl bg-white text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm placeholder-ink/40"
            />
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="user-management-card bg-white rounded-[2rem] shadow-sm border border-ink/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-mist/30 border-b border-ink/5">
                <th className="px-6 py-4 text-left text-xs font-bold text-ink/70 uppercase tracking-wider font-sans">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-ink/20 text-accent focus:ring-accent focus:ring-2 focus:ring-offset-0 accent-accent cursor-pointer w-4 h-4"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-ink/70 uppercase tracking-wider font-sans">
                  User
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-ink/70 uppercase tracking-wider font-sans">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-ink/70 uppercase tracking-wider font-sans">
                  Role
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-ink/70 uppercase tracking-wider font-sans">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-ink/70 uppercase tracking-wider font-sans">
                  Orders
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-ink/70 uppercase tracking-wider font-sans">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-cream/40 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user._id || user.id)}
                      onChange={() => handleSelectUser(user._id || user.id)}
                      className="rounded border-ink/20 text-accent focus:ring-accent focus:ring-2 focus:ring-offset-0 accent-accent cursor-pointer w-4 h-4"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-bold text-ink font-serif">
                        {user.name}
                      </div>
                      <div className="text-xs text-ink/50 mt-0.5 font-sans">
                        Joined {user.joinDate}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-ink/80 space-y-1">
                      <div className="flex items-center">
                        <FiMail className="mr-1.5 text-accent" size={14} />
                        {user.email}
                      </div>
                      <div className="flex items-center">
                        <FiPhone className="mr-1.5 text-accent" size={14} />
                        {user.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border shadow-sm ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border shadow-sm ${getStatusColor(user.status)}`}>
                        {user.status}
                      </span>
                      <button
                        onClick={() => toggleUserStatus(user._id || user.id, user.status)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors border shadow-sm ${
                          user.status === 'active' 
                            ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border-rose-200/50' 
                            : 'bg-[#EAF2EE] text-[#15803D] hover:bg-[#D1E7DD] border-[#D1E7DD]'
                        }`}
                      >
                        {user.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-ink font-bold font-serif">
                    {user.totalOrders}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => handleEditUser(user)}
                        className="text-accent hover:text-dark-choco p-1.5 hover:bg-accent/10 rounded-xl transition-all duration-300"
                        title="Edit User"
                      >
                        <FiEdit size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-rose-600 hover:text-rose-800 p-1.5 hover:bg-rose-50 rounded-xl transition-all duration-300"
                        title="Delete User"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-ink/50 text-lg font-light bg-white">
                    {searchTerm ? 'No users found matching your search.' : 'No customer accounts yet. The first order will create one.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] max-w-md w-full p-6 border border-ink/5 shadow-2xl relative product-list-card">
            <h3 className="text-xl font-bold text-ink mb-4 font-serif">
              {editingUser ? 'Edit User Details' : 'Add New User'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-ink mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm placeholder-ink/40"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-ink mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm placeholder-ink/40"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-ink mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm placeholder-ink/40"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-ink mb-1.5">
                  Role
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm"
                >
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-ink mb-1.5">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4 border-t border-ink/5 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-ink/75 border border-ink/10 hover:bg-mist/30 font-semibold rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-dark-choco hover:bg-accent text-white font-semibold rounded-xl transition-all duration-300 shadow-md shadow-dark-choco/10 hover:shadow-accent/20"
                >
                  {editingUser ? 'Save Changes' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;

