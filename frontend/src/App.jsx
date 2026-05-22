import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'tailwindcss/tailwind.css';
import './styles/animations.css';

import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';
import Product from './pages/Product';
import Login from './pages/Login';
import Cart from './pages/Cart';
import PlaceOrder from './pages/PlaceOrder';
import Orders from './pages/Orders';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Profile from './pages/Profile';
import Addresses from './pages/Addresses';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailure from './pages/PaymentFailure';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchBar from './components/SearchBar';

const StandardPage = ({ children }) => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
    {children}
  </div>
);

const App = () => {
  return (
    <div className="min-h-screen text-ink bg-cream">
      <ToastContainer />
      <Navbar />
      <SearchBar />
      <main className="w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<StandardPage><About /></StandardPage>} />
          <Route path="/contact" element={<StandardPage><Contact /></StandardPage>} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/cart" element={<StandardPage><Cart /></StandardPage>} />
          <Route path="/login" element={<StandardPage><Login /></StandardPage>} />
          <Route path="/forgot-password" element={<StandardPage><ForgotPassword /></StandardPage>} />
          <Route path="/reset-password/:token" element={<StandardPage><ResetPassword /></StandardPage>} />
          <Route path="/profile" element={<StandardPage><Profile /></StandardPage>} />
          <Route path="/profile/addresses" element={<StandardPage><Addresses /></StandardPage>} />
          <Route path="/place-order" element={<StandardPage><PlaceOrder /></StandardPage>} />
          <Route path="/order/success" element={<StandardPage><PaymentSuccess /></StandardPage>} />
          <Route path="/order/failed" element={<StandardPage><PaymentFailure /></StandardPage>} />
          <Route path="/orders" element={<StandardPage><Orders /></StandardPage>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
