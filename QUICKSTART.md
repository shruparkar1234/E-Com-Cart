# Quick Setup Guide - Mock E-Commerce Cart

## Prerequisites Checklist
- [ ] Node.js installed (v14+)
- [ ] MongoDB installed and running
- [ ] Terminal/Command line access

## 🚀 Quick Start (5 minutes)

### 1. Start MongoDB
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or manually
mongod
```

### 2. Setup Backend
```bash
cd backend
npm install
npm run seed
npm start
```
✅ Backend running on http://localhost:5000

### 3. Setup Frontend (New Terminal)
```bash
cd frontend
npm install
npm start
```
✅ Frontend running on http://localhost:3000

## 🧪 Verify Installation

1. Open http://localhost:3000
2. You should see 10 products
3. Try adding items to cart
4. Complete a checkout

## ⚠️ Troubleshooting

### MongoDB Not Running
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB
brew services start mongodb-community
```

### Port Already in Use
```bash
# Backend (change in .env)
PORT=5001

# Frontend (will auto-prompt for different port)
```

### Dependencies Issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 Default Credentials
- MongoDB URI: `mongodb://localhost:27017/ecom-cart`
- Backend Port: `5000`
- Frontend Port: `3000`

## ✨ Features to Test
1. ✅ Browse products
2. ✅ Add to cart
3. ✅ Update quantities
4. ✅ Remove items
5. ✅ Checkout flow
6. ✅ View receipt

## 🎉 You're Ready!
Start shopping at http://localhost:3000
