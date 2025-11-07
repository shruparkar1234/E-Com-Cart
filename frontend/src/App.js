import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import { cartAPI } from './services/api';
import './App.css';

function AppContent() {
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const location = useLocation();
  
  // Check if we're on the landing page
  const isLandingPage = location.pathname === '/';

  const fetchCart = async () => {
    try {
      const response = await cartAPI.get();
      setCartItems(response.data.items);
      setCartCount(response.data.items.reduce((sum, item) => sum + item.quantity, 0));
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleCartUpdate = () => {
    fetchCart();
  };

  return (
    <div className="App">
      {/* Only show header and footer when NOT on landing page */}
      {!isLandingPage && (
        <header className="app-header">
          <div className="header-content">
            <Link to="/" className="logo">
              <h1>🛍️ Vibe Commerce</h1>
            </Link>
            <nav className="nav-menu">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/products" className="nav-link">Products</Link>
              <Link to="/cart" className="nav-link cart-link">
                🛒 Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
            </nav>
          </div>
        </header>
      )}

      <main className={isLandingPage ? "main-content-landing" : "main-content"}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<ProductGrid onCartUpdate={handleCartUpdate} />} />
          <Route path="/cart" element={<Cart cartItems={cartItems} onCartUpdate={handleCartUpdate} />} />
          <Route path="/checkout" element={<Checkout cartItems={cartItems} onCartUpdate={handleCartUpdate} />} />
        </Routes>
      </main>

      {!isLandingPage && (
        <footer className="app-footer">
          <p>&copy; 2025 Vibe Commerce. Mock E-Commerce Cart Demo.</p>
        </footer>
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
