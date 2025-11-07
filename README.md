# 🛍️ Mock E-Commerce Cart

A full-stack shopping cart application built for Vibe Commerce screening assignment. This application demonstrates a complete e-commerce flow with product browsing, cart management, and checkout functionality.

## 📋 Overview

This is a modern full-stack web application featuring:
- **Premium UI/UX Design** with gradient themes and animations
- **Responsive Product Catalog** with 10 mock items and 3D card effects
- **Interactive Shopping Cart** with smooth animations and real-time updates
- **Professional Checkout Flow** with form validation and elegant design
- **Order Confirmation** with receipt modal display
- **Mobile-First Design** optimized for all screen sizes (360px to 1400px+)
- **Modern Color Scheme** featuring deep blues (#1e3c72, #2a5298) and golden accents (#fdbb2d)

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework with hooks
- **React Router** - Client-side routing with navigation
- **Axios** - HTTP client for API communication
- **CSS3** - Advanced styling with:
  - CSS Grid & Flexbox for layouts
  - CSS Transforms & Transitions for animations
  - CSS Gradients for visual effects
  - Custom Properties for theming
  - Media Queries for responsive design
  - Backdrop filters for glass-morphism
  - CSS Animations with keyframes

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

### Quick Start (Recommended)

For the fastest setup, use the included startup script:

```bash
# Make the script executable (first time only)
chmod +x start-dev.sh

# Run the script
./start-dev.sh
```

This will automatically:
1. Check if MongoDB is running
2. Seed the database (if needed)
3. Start both backend and frontend servers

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

### Enhanced Navigation Bar
- **Gradient Header**: Multi-color gradient with animated slide-down entrance
- **Logo Animation**: Hover effects with scale transformation and underline animation
- **Nav Links**: Glass-morphism buttons with glow effects on hover
- **Cart Badge**: Animated counter with pulse effect and gradient background
- **Sticky Positioning**: Header stays visible while scrolling with backdrop blur
- **Responsive Menu**: Stacks vertically on mobile with optimized spacing

### Product Catalog
- **Grid Layout**: Auto-responsive grid (1-4 columns based on screen size)
- **3D Card Effects**: Hover transformations with elevation and scaling
- **Category Badges**: Animated labels that slide in on hover
- **Product Images**: Shimmer effect on hover with drop shadows
- **Star Ratings**: Dynamic 5-star system with color gradients
- **Price Display**: Gradient text effect with scale animation
- **Add to Cart Button**: Multi-layered hover with ripple and icon transitions
- **Stock Indicators**: Color-coded badges with pulse animations
- **Staggered Loading**: Cards animate in sequence on page load

### Shopping Cart
- **Modern Card Design**: White cards with gradient hover effects
- **Item Controls**: Stylized quantity buttons with shadow effects
- **Price Highlights**: Gradient text for prices and totals
- **Remove Buttons**: Red gradient with ripple effect
- **Cart Summary**: Sticky section with animated total display
- **Action Buttons**: Dual CTAs with unique hover animations
- **Empty State**: Floating cart icon with encouraging message
- **Responsive Layout**: Single column on mobile, optimized spacing

### Checkout Process
- **Two-Column Layout**: Form on left, order summary on right (stacks on mobile)
- **Elegant Form Inputs**: Large, accessible fields with focus animations
- **Inline Validation**: Real-time error messages with shake effect
- **Submit Button**: Premium gradient with ripple and arrow animation
- **Order Summary Card**: Sticky sidebar with gradient border accent
- **Item List**: Custom scrollbar with gradient thumb
- **Summary Items**: Individual cards with left border animation on hover
- **Total Display**: Large gradient text with pulse animation
- **Success State**: Modal receipt with celebration design

### Order Receipt
- **Modal Overlay**: Backdrop blur with fade-in animation
- **Receipt Card**: White card with gradient top border
- **Order Details**: Organized sections with clear hierarchy
- **Itemized List**: Clean table layout with alternating row colors
- **Success Icons**: Checkmarks and celebration elements
- **Close Button**: Prominent CTA to return to shopping

## 🎨 UI/UX Features

### Enhanced Modern Design
- **Premium Navigation Bar**
  - Gradient background with animated hover effects
  - Sticky header with backdrop blur
  - Animated cart badge with pulse effect
  - Smooth transitions and micro-interactions
  - Responsive mobile menu layout

- **Stunning Product Grid**
  - Card-based layout with 3D hover effects
  - Gradient text and category badges
  - Shimmer effects on image hover
  - Star ratings display
  - Stock indicators with animations
  - Staggered card animations on load

- **Professional Checkout Experience**
  - Two-column layout with sticky order summary
  - Elegant form inputs with focus animations
  - Real-time validation with shake effects
  - Gradient accent lines and borders
  - Animated submit button with ripple effect
  - Custom scrollbar for item list

- **Interactive Shopping Cart**
  - Item cards with hover transformations
  - Gradient pricing displays
  - Smooth quantity controls
  - Animated remove buttons
  - Floating action buttons with icon transitions

### Design System
- **Color Palette**: Deep blues (#1e3c72, #2a5298) with golden accents (#fdbb2d)
- **Typography**: Bold, modern fonts with gradient text effects
- **Shadows**: Multi-layered shadows for depth
- **Animations**: Cubic-bezier easing for smooth, premium feel
- **Borders**: Rounded corners (12-24px) throughout
- **Responsive Breakpoints**: 1024px, 768px, 480px, 360px

### User Experience
- **Responsive Design** - Optimized for mobile, tablet, and desktop (360px - 1400px+)
- **Loading States** - Skeleton screens and animated spinners
- **User Feedback** - Toast notifications with slide-in animations
- **Error Handling** - Inline validation with visual feedback
- **Accessibility** - High contrast ratios and focus indicators
- **Performance** - CSS animations using GPU acceleration

## 🧪 Testing the Application

1. **Browse Products**: Navigate to the home page to see all products with modern card designs
2. **Interact with Products**: Hover over product cards to see 3D effects and animations
3. **Add to Cart**: Click "Add to Cart" button with ripple effect animation
4. **View Cart**: Click the animated cart badge in the navigation bar
5. **Update Quantities**: Use the gradient +/- buttons in the cart
6. **Remove Items**: Click the red gradient "Remove" button with hover effects
7. **Checkout**: Click "Proceed to Checkout" button with arrow animation
8. **Fill Form**: Enter name and email with real-time validation feedback
9. **Place Order**: Submit the form to see the animated receipt modal
10. **Responsive Test**: Resize browser to see mobile, tablet, and desktop layouts

### UI/UX Highlights to Notice

- **Navigation Bar**: Gradient header with glass-morphism effects and animated cart badge
- **Product Cards**: 3D hover transformations with shimmer effects on images
- **Buttons**: Multi-layered hover effects with ripples and icon transitions
- **Form Inputs**: Focus animations with color transitions and validation feedback
- **Checkout Summary**: Sticky sidebar with custom scrollbar and gradient accents
- **Animations**: Smooth cubic-bezier transitions throughout the app
- **Mobile Experience**: Optimized touch targets and stacked layouts

## 🔧 Development

### Design Philosophy

This application follows modern UI/UX best practices:

**Visual Hierarchy**
- Large, bold typography for headings with gradient effects
- Clear content sections with distinct visual separation
- Strategic use of color to guide user attention

**Interaction Design**
- Hover states on all interactive elements
- Loading and processing states for user feedback
- Smooth transitions using CSS transforms and cubic-bezier easing
- Haptic-like feedback through scale and shadow changes

**Color Psychology**
- Deep blues (#1e3c72, #2a5298) for trust and professionalism
- Golden yellows (#fdbb2d) for warmth and call-to-action
- Red gradients for delete/remove actions
- Green gradients for success messages

**Animation Principles**
- GPU-accelerated transforms (translate, scale, rotate)
- Staggered animations for list items
- Entrance animations on page load
- Micro-interactions on hover and focus
- 200-600ms duration for optimal UX

**Accessibility Considerations**
- High contrast ratios (WCAG AA compliant)
- Large touch targets (44x44px minimum on mobile)
- Focus indicators on all interactive elements
- Semantic HTML structure
- Responsive font sizes (rem units)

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
- ✅ **Enhanced UI/UX with modern design system**
- ✅ **Premium animations and transitions**
- ✅ **Gradient color scheme and glass-morphism effects**
- ✅ **Interactive hover states and micro-interactions**
- ✅ **Mobile-first responsive breakpoints**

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
