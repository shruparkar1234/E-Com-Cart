# Frontend - Mock E-Commerce Cart

## Overview
React-based frontend for the Mock E-Commerce Cart application with responsive design and modern UI.

## Tech Stack
- **Framework**: React 18
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3 (custom)

## Features
- Product grid with 10 mock products
- Shopping cart management
- Quantity updates
- Item removal
- Checkout flow
- Order receipt modal
- Responsive design
- Real-time cart updates

## Project Structure
```
src/
├── components/
│   ├── ProductGrid.js/css    # Product listing
│   ├── Cart.js/css           # Shopping cart
│   ├── Checkout.js/css       # Checkout form
│   └── ReceiptModal.js/css   # Order receipt
├── services/
│   └── api.js                # API integration
├── App.js/css                # Main app
└── index.js/css              # Entry point
```

## Setup & Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm start
```

3. Build for production:
```bash
npm run build
```

## Available Scripts
- `npm start` - Start development server (http://localhost:3000)
- `npm run build` - Create production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## API Integration
The frontend connects to the backend API via a proxy configuration in `package.json`:
```json
"proxy": "http://localhost:5000"
```

All API calls are made through the `services/api.js` module.

## Components

### ProductGrid
Displays all available products in a responsive grid layout with "Add to Cart" functionality.

### Cart
Shows cart items with quantity controls, remove buttons, and total calculation.

### Checkout
Form for customer information (name, email) with validation and order submission.

### ReceiptModal
Modal displaying order confirmation with receipt details.

## Responsive Design
The application is fully responsive with breakpoints at:
- Mobile: < 480px
- Tablet: 481px - 768px
- Desktop: > 768px

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
