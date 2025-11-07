import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const [showContent, setShowContent] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Trigger content animation after initial mount
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleStartShopping = () => {
    navigate('/products');
  };

  return (
    <div className="landing-page">
      {/* Glassmorphism Background Shapes */}
      <div className="glass-shapes">
        <div className="glass-shape shape-1"></div>
        <div className="glass-shape shape-2"></div>
        <div className="glass-shape shape-3"></div>
      </div>

      {/* Hero Content */}
      <div className={`hero-content ${showContent ? 'show' : ''}`}>
        {/* Logo */}
        <div className="logo">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="35" fill="rgba(255, 255, 255, 0.1)" />
            <path
              d="M25 30 L25 55 C25 58 27 60 30 60 L50 60 C53 60 55 58 55 55 L55 30"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M30 30 C30 25 34 20 40 20 C46 20 50 25 50 30"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className="hero-title">Vibe Commerce</h1>

        {/* Subtitle */}
        <p className="hero-subtitle">
          Discover amazing products at unbeatable prices.
        </p>

        {/* CTA Button */}
        <button className="cta-button" onClick={handleStartShopping}>
          Start Shopping
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
