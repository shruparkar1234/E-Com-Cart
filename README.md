# 🛍️ Mock E-Commerce Cart

A full-stack shopping cart application built for Vibe Commerce screening assignment. This application demonstrates a complete e-commerce flow with product browsing, cart management, and checkout functionality.

## 📋 Overview

This is a modern full-stack web application featuring:
- Product catalog with 10 mock items
- Add/Remove items from cart
- Update item quantities
- Shopping cart with real-time totals
- Checkout process with customer information
- Mock order receipt generation
- Responsive design for mobile and desktop

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

## 📁 Project Structure

```
Mock E-Com Cart/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── models/
│   │   ├── Product.js            # Product schema
│   │   ├── Cart.js               # Cart schema
│   │   └── Order.js              # Order schema
│   ├── routes/
│   │   ├── products.js           # Product endpoints
│   │   ├── cart.js               # Cart endpoints
│   │   └── checkout.js           # Checkout endpoint
│   ├── server.js                 # Express server
│   ├── seedData.js               # Database seeding script
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductGrid.js    # Product listing
│   │   │   ├── ProductGrid.css
│   │   │   ├── Cart.js           # Shopping cart
│   │   │   ├── Cart.css
│   │   │   ├── Checkout.js       # Checkout form
│   │   │   ├── Checkout.css
│   │   │   ├── ReceiptModal.js   # Order receipt
│   │   │   └── ReceiptModal.css
│   │   ├── services/
│   │   │   └── api.js            # API service layer
│   │   ├── App.js                # Main app component
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Before running this application, make sure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

### Installation

1. **Clone or download this repository**

2. **Set up MongoDB**
   
   Make sure MongoDB is running on your system:
   ```bash
   # macOS (if installed via Homebrew)
   brew services start mongodb-community
   
   # Or run manually
   mongod
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

The backend uses environment variables. The `.env` file is already created with default values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecom-cart
```

You can modify these values if needed.

## 🎯 Running the Application

### Step 1: Seed the Database

Before running the app for the first time, seed the database with mock products:

```bash
cd backend
npm run seed
```

You should see:
```
Connected to MongoDB
Cleared existing products
Products seeded successfully!
```

### Step 2: Start the Backend Server

In the `backend` directory:

```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend server will start on **http://localhost:5000**

### Step 3: Start the Frontend

In a new terminal, navigate to the `frontend` directory:

```bash
cd frontend
npm start
```

The React app will start on **http://localhost:3000** and automatically open in your browser.

## 📡 API Endpoints

### Products

- **GET** `/api/products`
  - Get all products
  - Response: Array of product objects

- **GET** `/api/products/:id`
  - Get single product by ID
  - Response: Product object

### Cart

- **GET** `/api/cart`
  - Get current cart contents
  - Response: Cart object with items and total

- **POST** `/api/cart`
  - Add item to cart
  - Body: `{ productId: string, quantity: number }`
  - Response: Updated cart object

- **PUT** `/api/cart/:itemId`
  - Update item quantity
  - Body: `{ quantity: number }`
  - Response: Updated cart object

- **DELETE** `/api/cart/:itemId`
  - Remove item from cart
  - Response: Updated cart object

- **DELETE** `/api/cart`
  - Clear entire cart
  - Response: Empty cart object

### Checkout

- **POST** `/api/checkout`
  - Process checkout and create order
  - Body: `{ customerName: string, customerEmail: string, cartItems: array }`
  - Response: Order receipt with order ID, items, total, and timestamp

## 🎨 Features

### Product Catalog
- Grid layout with product cards
- Product images, names, descriptions, and prices
- "Add to Cart" functionality
- Low stock indicators
- Responsive design

### Shopping Cart
- View all cart items
- Update quantities with +/- buttons
- Remove individual items
- Real-time total calculation
- Empty cart state
- Navigate to checkout

### Checkout Process
- Customer information form (name and email)
- Form validation
- Order summary sidebar
- Submit order functionality

### Order Receipt
- Modal display with order confirmation
- Order ID and timestamp
- Customer details
- Itemized list of purchases
- Total amount
- Success message

## 🎨 UI/UX Features

- **Responsive Design** - Works on mobile, tablet, and desktop
- **Modern UI** - Gradient colors, smooth animations, and shadows
- **User Feedback** - Loading states, success messages, and error handling
- **Intuitive Navigation** - Clear routing between pages
- **Professional Styling** - Clean and modern design aesthetic

## 🧪 Testing the Application

1. **Browse Products**: Navigate to the home page to see all products
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click the cart icon in the header
4. **Update Quantities**: Use +/- buttons in the cart
5. **Remove Items**: Click "Remove" button
6. **Checkout**: Click "Proceed to Checkout"
7. **Fill Form**: Enter name and email
8. **Place Order**: Submit the form to see the receipt

## 🔧 Development

### Backend Scripts
```bash
npm start       # Start server
npm run dev     # Start with nodemon (auto-reload)
npm run seed    # Seed database with products
```

### Frontend Scripts
```bash
npm start       # Start development server
npm run build   # Build for production
npm test        # Run tests
```

## 📦 Mock Product Data

The application includes 10 mock products:
1. Wireless Headphones - $79.99
2. Smart Watch - $199.99
3. Laptop Stand - $49.99
4. USB-C Hub - $39.99
5. Mechanical Keyboard - $129.99
6. Wireless Mouse - $29.99
7. Portable SSD 1TB - $149.99
8. Webcam HD - $69.99
9. Phone Stand - $19.99
10. Bluetooth Speaker - $59.99

## 🌐 Deployment

This application is designed for local development and GitHub deployment (code only, no hosting).

To prepare for deployment:
1. Build the frontend: `cd frontend && npm run build`
2. Configure your hosting environment variables
3. Deploy backend to a Node.js hosting service (Heroku, Railway, etc.)
4. Deploy frontend to a static hosting service (Netlify, Vercel, etc.)
5. Update the API base URL in frontend to point to deployed backend

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` or `brew services start mongodb-community`
- Check the connection string in `.env` file

### Port Already in Use
- Backend: Change `PORT` in `.env` file
- Frontend: It will automatically prompt to use a different port

### Products Not Showing
- Make sure you ran the seed script: `npm run seed`
- Check backend console for errors

### Cart Not Updating
- Ensure backend server is running
- Check browser console for API errors
- Verify proxy setting in frontend `package.json`

## 📝 Assignment Requirements Checklist

### Backend APIs ✅
- ✅ GET /api/products - Returns 10 mock items
- ✅ POST /api/cart - Add items with productId and quantity
- ✅ DELETE /api/cart/:id - Remove item from cart
- ✅ GET /api/cart - Get cart with total
- ✅ POST /api/checkout - Process checkout and return receipt

### Frontend Features ✅
- ✅ Products grid with "Add to Cart" buttons
- ✅ Cart view with items, quantities, and total
- ✅ Remove and update item functionality
- ✅ Checkout form with name and email fields
- ✅ Receipt modal after successful checkout
- ✅ Responsive design for all screen sizes

### Technical Requirements ✅
- ✅ React frontend
- ✅ Node.js/Express backend
- ✅ MongoDB database
- ✅ REST API architecture
- ✅ GitHub ready (no hosting required)

## 👨‍💻 Author

Created for Vibe Commerce screening assignment

## � License

This project is created for educational and demonstration purposes.

---

**Happy Shopping! 🛒**