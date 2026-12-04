import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { FiUser, FiSettings, FiBell, FiShield, FiSave } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState(() => {
    const saved = localStorage.getItem('hoc_admin_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Hooked on Cakes Admin',
      email: 'admin@hookedoncakes.example',
      phone: '',
      role: 'admin',
      avatar: ''
    };
  });

  const [systemSettings, setSystemSettings] = useState(() => {
    const saved = localStorage.getItem('hoc_admin_settings');
    return saved ? JSON.parse(saved) : {
      siteName: 'HookedOnCakes Admin',
      siteDescription: 'Premium cake store management system',
      currency: 'INR',
      timezone: 'UTC+5:30',
      language: 'English'
    };
  });

  const [notificationSettings, setNotificationSettings] = useState(() => {
    const saved = localStorage.getItem('hoc_admin_notifications');
    return saved ? JSON.parse(saved) : {
      emailNotifications: true,
      orderNotifications: true,
      inventoryAlerts: true,
      userRegistrations: false,
      dailyReports: true
    };
  });

  useEffect(() => {
    gsap.fromTo('.settings-card', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    );
  }, [activeTab]);

  const tabs = [
    { id: 'profile', name: 'Profile', icon: FiUser },
    { id: 'system', name: 'System', icon: FiSettings },
    { id: 'notifications', name: 'Notifications', icon: FiBell },
    { id: 'security', name: 'Security', icon: FiShield }
  ];

  const handleSaveProfile = (e) => {
    e.preventDefault();
    localStorage.setItem('hoc_admin_profile', JSON.stringify(profileData));
    toast.success('Profile updated successfully!');
  };

  const handleSaveSystem = (e) => {
    e.preventDefault();
    localStorage.setItem('hoc_admin_settings', JSON.stringify(systemSettings));
    toast.success('System settings updated successfully!');
  };

  const handleSaveNotifications = (e) => {
    e.preventDefault();
    localStorage.setItem('hoc_admin_notifications', JSON.stringify(notificationSettings));
    toast.success('Notification settings updated successfully!');
  };

  const renderProfileSettings = () => (
    <form onSubmit={handleSaveProfile} className="space-y-6 animate-fadeIn">
      <div>
        <h3 className="text-lg font-bold text-ink font-serif mb-4">
          Personal Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={profileData.name}
              onChange={(e) => setProfileData({...profileData, name: e.target.value})}
              className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm placeholder-ink/40 font-medium"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={profileData.email}
              onChange={(e) => setProfileData({...profileData, email: e.target.value})}
              className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm placeholder-ink/40 font-medium"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              value={profileData.phone}
              onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
              className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm placeholder-ink/40 font-medium"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">
              Role
            </label>
            <input
              type="text"
              value={profileData.role}
              readOnly
              className="w-full px-4 py-2.5 border border-ink/10 rounded-xl bg-mist/20 text-ink/50 cursor-not-allowed font-semibold"
            />
          </div>
        </div>
        
        <div className="mt-6 flex justify-end pt-4 border-t border-ink/5">
          <button
            type="submit"
            className="ledger-button ledger-button--solid"
          >
            <FiSave className="mr-2" size={16} />
            Save Profile
          </button>
        </div>
      </div>
    </form>
  );

  const renderSystemSettings = () => (
    <form onSubmit={handleSaveSystem} className="space-y-6 animate-fadeIn">
      <div>
        <h3 className="text-lg font-bold text-ink font-serif mb-4">
          General Settings
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">
              Site Name
            </label>
            <input
              type="text"
              value={systemSettings.siteName}
              onChange={(e) => setSystemSettings({...systemSettings, siteName: e.target.value})}
              className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm font-medium"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">
              Currency
            </label>
            <select
              value={systemSettings.currency}
              onChange={(e) => setSystemSettings({...systemSettings, currency: e.target.value})}
              className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm font-semibold"
            >
              <option value="INR">INR - Indian Rupee (₹)</option>
              <option value="USD">USD - US Dollar ($)</option>
              <option value="EUR">EUR - Euro (€)</option>
              <option value="GBP">GBP - British Pound (£)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">
              Timezone
            </label>
            <select
              value={systemSettings.timezone}
              onChange={(e) => setSystemSettings({...systemSettings, timezone: e.target.value})}
              className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm font-semibold"
            >
              <option value="UTC+5:30">UTC+5:30 (India Standard Time)</option>
              <option value="UTC-5">UTC-5 (Eastern Time)</option>
              <option value="UTC-6">UTC-6 (Central Time)</option>
              <option value="UTC-7">UTC-7 (Mountain Time)</option>
              <option value="UTC-8">UTC-8 (Pacific Time)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">
              Language
            </label>
            <select
              value={systemSettings.language}
              onChange={(e) => setSystemSettings({...systemSettings, language: e.target.value})}
              className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm font-semibold"
            >
              <option value="English">English</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
            </select>
          </div>
        </div>
        
        <div className="mt-6">
          <label className="block text-sm font-bold text-ink mb-1.5">
            Site Description
          </label>
          <textarea
            value={systemSettings.siteDescription}
            onChange={(e) => setSystemSettings({...systemSettings, siteDescription: e.target.value})}
            rows={3}
            className="w-full px-4 py-2.5 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink transition-all duration-300 shadow-sm placeholder-ink/40 font-medium resize-none"
          />
        </div>
        
        <div className="mt-6 p-4 bg-mist/20 border border-ink/5 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-ink">Dark Mode (Coming Soon)</h4>
              <p className="text-sm text-ink/60 mt-0.5 font-medium">Enjoy our premium high-contrast warm cream theme</p>
            </div>
            <button
              type="button"
              disabled
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-ink/10 opacity-50 cursor-not-allowed"
            >
              <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1" />
            </button>
          </div>
        </div>
        
        <div className="mt-6 flex justify-end pt-4 border-t border-ink/5">
          <button
            type="submit"
            className="ledger-button ledger-button--solid"
          >
            <FiSave className="mr-2" size={16} />
            Save Settings
          </button>
        </div>
      </div>
    </form>
  );

  const renderNotificationSettings = () => (
    <form onSubmit={handleSaveNotifications} className="space-y-6 animate-fadeIn">
      <div>
        <h3 className="text-lg font-bold text-ink font-serif mb-4">
          Notification Preferences
        </h3>
        
        <div className="space-y-1">
          {Object.entries(notificationSettings).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between py-4 border-b border-ink/5 last:border-b-0">
              <div>
                <h4 className="font-bold text-ink text-sm sm:text-base">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </h4>
                <p className="text-xs sm:text-sm text-ink/60 font-medium mt-0.5">
                  {key === 'emailNotifications' && 'Receive notifications via email'}
                  {key === 'orderNotifications' && 'Get notified about new orders'}
                  {key === 'inventoryAlerts' && 'Low stock and inventory warnings'}
                  {key === 'userRegistrations' && 'New user registration alerts'}
                  {key === 'dailyReports' && 'Daily summary reports'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNotificationSettings({...notificationSettings, [key]: !value})}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                  value ? 'bg-accent' : 'bg-ink/10'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                  value ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-6 flex justify-end pt-4 border-t border-ink/5">
          <button
            type="submit"
            className="ledger-button ledger-button--solid"
          >
            <FiSave className="mr-2" size={16} />
            Save Preferences
          </button>
        </div>
      </div>
    </form>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-ink font-serif mb-2">
          Security
        </h3>
        <p className="max-w-xl text-sm leading-relaxed text-ink/60">
          Password changes and two-factor authentication are not exposed in this
          demo. The owner account is seeded by the API; rotate its password in the
          backend environment and redeploy.
        </p>

        <div className="mt-5 border border-ink/10 p-4">
          <p className="ledger-kicker">Current session</p>
          <p className="mt-1 font-serif text-lg text-ink">This browser</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/45">
            Owner token stored locally · sign out from the sidebar to end it
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="ledger-page">
      <header className="ledger-masthead">
        <div>
          <p className="ledger-kicker">House / owner settings</p>
          <h1 className="ledger-title mt-4">
            House <em>rules.</em>
          </h1>
          <p className="ledger-lede mt-5">
            Account details, the currency and timezone this ledger reports, and the
            notifications the kitchen sends. Preferences stay in this browser.
          </p>
        </div>
        <dl className="ledger-totals">
          <div>
            <dt>Signed in as</dt>
            <dd className="!text-2xl">Owner</dd>
            <span>single-owner demo account</span>
          </div>
          <div>
            <dt>Storage</dt>
            <dd className="!text-2xl">Local</dd>
            <span>profile and preferences</span>
          </div>
        </dl>
      </header>

      <div className="ledger-panel mt-8">
        <div className="ledger-panel__head">
          <h2>Settings</h2>
          <span className="ledger-panel__meta">Saved in this browser</span>
        </div>
        <div className="border-b border-ink/10">
          <nav className="flex gap-6 overflow-x-auto px-4" aria-label="Settings sections">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                className={`flex shrink-0 items-center border-b-2 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-colors ${
                  activeTab === tab.id
                    ? 'border-warm-rose text-warm-rose'
                    : 'border-transparent text-ink/50 hover:text-ink'
                }`}
              >
                <tab.icon className="mr-2" size={14} aria-hidden="true" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-5">
          {activeTab === 'profile' && renderProfileSettings()}
          {activeTab === 'system' && renderSystemSettings()}
          {activeTab === 'notifications' && renderNotificationSettings()}
          {activeTab === 'security' && renderSecuritySettings()}
        </div>
      </div>
    </div>
  );
};

export default Settings;