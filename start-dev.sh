#!/bin/bash

echo "Starting Mock E-Com Cart Development Servers..."
echo ""

# Start backend in background
echo "Starting backend server on port 5001..."
cd backend
npm start &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 3

# Start frontend
echo "Starting frontend server on port 3000..."
cd ../frontend
npm start

# Cleanup function
cleanup() {
    echo ""
    echo "Shutting down servers..."
    kill $BACKEND_PID
    exit
}

trap cleanup EXIT INT TERM
