import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartAPI } from '../services/api';
import './Cart.css';

const Cart = ({ cartItems, onCartUpdate }) => {
  const navigate = useNavigate();
  const [updating, setUpdating] = useState({});
  const [message, setMessage] = useState('');

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setUpdating({ ...updating, [itemId]: true });
    try {
      await cartAPI.updateItem(itemId, newQuantity);
      onCartUpdate();
    } catch (error) {
      console.error('Error updating quantity:', error);
      setMessage('Error updating quantity');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setUpdating({ ...updating, [itemId]: false });
    }
  };

  const handleRemoveItem = async (itemId, itemName) => {
    setUpdating({ ...updating, [itemId]: true });
    try {
      await cartAPI.removeItem(itemId);
      setMessage(`🗑️ ${itemName} removed from cart`);
      setTimeout(() => setMessage(''), 3000);
      onCartUpdate();
    } catch (error) {
      console.error('Error removing item:', error);
      setMessage('❌ Error removing item');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setUpdating({ ...updating, [itemId]: false });
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      setMessage('🛒 Your cart is empty');
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h2>🛒 Shopping Cart</h2>
        <div className="empty-cart">
          <p>Your cart is feeling lonely!</p>
          <button className="continue-shopping-btn" onClick={() => navigate('/')}>
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>🛒 Shopping Cart</h2>
      
      {message && <div className="cart-message">{message}</div>}
      
      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item._id} className="cart-item">
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p className="cart-item-price">${item.price.toFixed(2)} each</p>
            </div>
            
            <div className="cart-item-controls">
              <div className="quantity-controls">
                <button
                  className="quantity-btn"
                  onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                  disabled={updating[item._id] || item.quantity <= 1}
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                  disabled={updating[item._id]}
                >
                  +
                </button>
              </div>
              
              <div className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              
              <button
                className="remove-btn"
                onClick={() => handleRemoveItem(item._id, item.name)}
                disabled={updating[item._id]}
              >
                <span>{updating[item._id] ? 'Removing...' : '🗑️ Remove'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="cart-summary">
        <div className="cart-total">
          <h3>Total</h3>
          <h3 className="total-amount">${calculateTotal().toFixed(2)}</h3>
        </div>
        
        <div className="cart-actions">
          <button className="continue-shopping-btn" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
