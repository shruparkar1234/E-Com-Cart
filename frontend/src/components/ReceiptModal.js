import React from 'react';
import './ReceiptModal.css';

const ReceiptModal = ({ receipt, onClose }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="receipt">
          <div className="receipt-header">
            <h2>✅ Order Confirmed!</h2>
            <p className="receipt-subtitle">Thank you for your purchase</p>
          </div>
          
          <div className="receipt-details">
            <div className="receipt-row">
              <span className="receipt-label">Order ID:</span>
              <span className="receipt-value">{receipt.orderId}</span>
            </div>
            
            <div className="receipt-row">
              <span className="receipt-label">Customer:</span>
              <span className="receipt-value">{receipt.customerName}</span>
            </div>
            
            <div className="receipt-row">
              <span className="receipt-label">Email:</span>
              <span className="receipt-value">{receipt.customerEmail}</span>
            </div>
            
            <div className="receipt-row">
              <span className="receipt-label">Date:</span>
              <span className="receipt-value">{formatDate(receipt.timestamp)}</span>
            </div>
          </div>
          
          <div className="receipt-items">
            <h3>Items Purchased</h3>
            {receipt.items.map((item, index) => (
              <div key={index} className="receipt-item">
                <div className="receipt-item-info">
                  <span>{item.name}</span>
                  <span className="receipt-item-qty">x{item.quantity}</span>
                </div>
                <span className="receipt-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          
          <div className="receipt-total">
            <h3>Total Paid:</h3>
            <h3 className="receipt-total-amount">${receipt.total.toFixed(2)}</h3>
          </div>
          
          <div className="receipt-footer">
            <p>A confirmation email has been sent to {receipt.customerEmail}</p>
            <button className="close-receipt-btn" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
