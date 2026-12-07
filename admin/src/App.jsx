import { useEffect, useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Importing Layout component for wrapping authenticated routes with a common layout (e.g., sidebar, header)
import Layout from './components/Layout/Layout';
// Importing Login component for unauthenticated users to log in
import Login from './pages/Login';
// Lazy loading page components to improve performance by loading them only when needed
const Dashboard = lazy(() => import('./pages/Dashboard')); // Main dashboard page
const UserManagement = lazy(() => import('./pages/UserManagement')); // Page for managing users
const ProductAdd = lazy(() => import('./pages/ProductAdd')); // Page for adding new products
const ProductList = lazy(() => import('./pages/ProductList')); // Page for listing all products
const ProductEdit = lazy(() => import('./pages/ProductEdit')); // Page for editing a product
const OrderManagement = lazy(() => import('./pages/OrderManagement')); // Page for managing orders
const Inventory = lazy(() => import('./pages/Inventory')); // Stock ledger
const EmailQueue = lazy(() => import('./pages/EmailQueue')); // Transactional email outbox
const Settings = lazy(() => import('./pages/Settings')); // Page for user settings

// Main App component that sets up routing and global UI structure
function App() {
  const [token, setToken] = useState(localStorage.getItem('hoc_admin_token') || '');
  
  // useEffect(() => {
  //   const t = localStorage.getItem('hoc_admin_token') || '';
  //   setToken(t);
  // }, []);

  return (
    // BrowserRouter (aliased as Router) provides routing context for the app
    // basename="/admin" tells React Router all routes are prefixed with /admin on the server
    <Router basename="/admin">
      {/* Root div with minimum screen height, light gray background, and smooth color transitions */}
      <div className="min-h-screen bg-gray-50 transition-colors duration-300">
        {/* Suspense wraps lazy-loaded components and shows a fallback UI while loading */}
        <Suspense fallback={<div>Loading...</div>}>
          {/* ErrorBoundary catches rendering errors in the Routes */}
            {/* Routes component defines all the possible routes in the app */}
            <Routes>
              {/* Conditionally render routes based on authentication status */}
              {!token ? (
                // Routes for unauthenticated users
                <>
                  {/* Public route for the login page */}
                  <Route
                    path="/login"
                    element={<Login setToken={setToken} />}
                  />
                  {/* Catch-all route redirects unauthenticated users to login */}
                  <Route path="*" element={<Navigate to="/login" replace />} />
                </>
              ) : (
                // Routes for authenticated users
                <Route
                  path="/"
                  element={<Layout />} // Layout provides common UI like sidebar, header
                >
                  {/* Index route redirects to dashboard */}
                  <Route index element={<Navigate to="/dashboard" replace />} />
                  {/* Dashboard route renders the main dashboard page */}
                  <Route path="dashboard" element={<Dashboard />} />
                  {/* User management route for managing user accounts */}
                  <Route path="users" element={<UserManagement />} />
                  {/* Route for adding a new product */}
                  <Route path="products/add" element={<ProductAdd />} />
                  {/* Route for listing all products */}
                  <Route path="products" element={<ProductList />} />
                  {/* Route for editing a specific product, using dynamic :id parameter */}
                  <Route path="products/edit/:id" element={<ProductEdit />} />
                  {/* Route for managing orders */}
                  <Route path="orders" element={<OrderManagement />} />
                  <Route path="inventory" element={<Inventory />} />
                  <Route path="emails" element={<EmailQueue />} />
                  {/* Route for user settings */}
                  <Route path="settings" element={<Settings />} />
                  {/* Catch-all route for invalid routes within authenticated section */}
                  <Route path="*" element={<div>404 - Page Not Found</div>} /> {/* Placeholder for NotFound */}
                </Route>
              )}
            </Routes>
        </Suspense>
        {/* ToastContainer for displaying notifications throughout the app */}
        <ToastContainer
          position="top-right" // Position notifications at the top-right corner
          autoClose={3000} // Automatically close notifications after 3 seconds
          hideProgressBar={false} // Show progress bar for notification duration
          newestOnTop={false} // Older notifications stay on top
          closeOnClick // Allow closing notifications by clicking
          rtl={false} // Left-to-right layout (not right-to-left)
          pauseOnFocusLoss // Pause notification timer when window loses focus
          draggable // Allow dragging notifications
          pauseOnHover // Pause notification timer on hover
          theme="colored" // Use colored theme for notifications
        />
      </div>
    </Router>
  );
}

// Export the App component as the default export
export default App;
