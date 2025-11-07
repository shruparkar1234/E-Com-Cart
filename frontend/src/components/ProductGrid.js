import React, { useState, useEffect } from 'react';
import { productsAPI, cartAPI } from '../services/api';
import './ProductGrid.css';

const ProductGrid = ({ onCartUpdate }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productsAPI.getAll();
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId, productName) => {
    setAddingToCart({ ...addingToCart, [productId]: true });
    try {
      await cartAPI.addItem(productId, 1);
      setMessage(`✨ ${productName} added to cart!`);
      setTimeout(() => setMessage(''), 3000);
      onCartUpdate();
    } catch (error) {
      console.error('Error adding to cart:', error);
      setMessage('❌ Error adding to cart');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setAddingToCart({ ...addingToCart, [productId]: false });
    }
  };

  // Function to get category from product name
  const getCategory = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('laptop') || lower.includes('phone') || lower.includes('watch') || lower.includes('headphones')) {
      return 'Electronics';
    } else if (lower.includes('shirt') || lower.includes('jeans') || lower.includes('sneakers') || lower.includes('jacket')) {
      return 'Fashion';
    } else if (lower.includes('bottle') || lower.includes('backpack') || lower.includes('chair')) {
      return 'Lifestyle';
    }
    return 'Featured';
  };

  // Function to generate rating (you can make this dynamic based on product data)
  const getProductRating = () => {
    return 4 + Math.random(); // Returns rating between 4.0 and 5.0
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`}>★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half">★</span>);
    }
    while (stars.length < 5) {
      stars.push(<span key={`empty-${stars.length}`} style={{ opacity: 0.3 }}>★</span>);
    }
    
    return stars;
  };

  if (loading) {
    return <div className="loading">🛍️ Loading amazing products...</div>;
  }

  return (
    <div className="product-grid-container">
      <div className="page-header">
        <h2 className="page-title">Discover Our Collection</h2>
        <p className="page-subtitle">Handpicked products just for you</p>
      </div>
      
      {message && <div className="success-message">{message}</div>}
      
      <div className="product-grid">
        {products.map((product) => {
          const rating = getProductRating();
          const category = getCategory(product.name);
          
          return (
            <div key={product._id} className="product-card">
              <div className="product-image">
                <div className="category-badge">{category}</div>
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  <div className="stars">{renderStars(rating)}</div>
                  <span>({rating.toFixed(1)})</span>
                </div>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <div className="product-price-container">
                    <span className="price-label">Price</span>
                    <span className="product-price">${product.price.toFixed(2)}</span>
                  </div>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(product._id, product.name)}
                    disabled={addingToCart[product._id]}
                  >
                    <span>{addingToCart[product._id] ? 'Adding...' : 'Add to Cart'}</span>
                  </button>
                </div>
                {product.stock < 20 && (
                  <div className="stock-badge low-stock">
                    🔥 Only {product.stock} left in stock!
                  </div>
                )}
                {product.stock >= 20 && product.stock < 50 && (
                  <div className="stock-badge in-stock">
                    ✓ In Stock
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductGrid;
