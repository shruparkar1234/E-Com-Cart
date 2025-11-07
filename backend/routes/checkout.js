const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// POST /api/checkout - Process checkout
router.post('/', async (req, res) => {
  try {
    const { customerName, customerEmail, cartItems } = req.body;

    if (!customerName || !customerEmail) {
      return res.status(400).json({ message: 'Customer name and email are required' });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    // Create order
    const order = new Order({
      customerName,
      customerEmail,
      items: cartItems,
      total,
      orderDate: new Date()
    });

    await order.save();

    // Clear cart after successful checkout
    const cart = await Cart.findOne({ sessionId: 'default-session' });
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    // Return receipt
    res.json({
      success: true,
      orderId: order._id,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      items: order.items,
      total: order.total,
      timestamp: order.orderDate
    });
  } catch (error) {
    res.status(500).json({ message: 'Error processing checkout', error: error.message });
  }
});

module.exports = router;
