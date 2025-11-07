# Backend - Mock E-Commerce Cart API

## Overview
RESTful API backend for the Mock E-Commerce Cart application built with Node.js, Express, and MongoDB.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Other**: CORS, Body-Parser, Dotenv

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### Cart
- `GET /api/cart` - Get cart contents
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update item quantity
- `DELETE /api/cart/:itemId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Checkout
- `POST /api/checkout` - Process checkout

### Health
- `GET /api/health` - Server health check

## Database Schema

### Product
```javascript
{
  name: String (required),
  price: Number (required),
  description: String (required),
  image: String (required),
  stock: Number (default: 100)
}
```

### Cart
```javascript
{
  sessionId: String (default: 'default-session'),
  items: [{
    productId: ObjectId (ref: Product),
    name: String,
    price: Number,
    quantity: Number (min: 1)
  }],
  total: Number (auto-calculated)
}
```

### Order
```javascript
{
  customerName: String (required),
  customerEmail: String (required),
  items: Array,
  total: Number (required),
  orderDate: Date (default: now)
}
```

## Setup & Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
# .env file
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecom-cart
```

3. Seed database:
```bash
npm run seed
```

4. Start server:
```bash
npm start          # Production
npm run dev        # Development with nodemon
```

## Environment Variables
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string

## Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm run seed` - Seed database with mock products

## Error Handling
All endpoints include comprehensive error handling with appropriate HTTP status codes and error messages.

## CORS
CORS is enabled for all origins to allow frontend development.
