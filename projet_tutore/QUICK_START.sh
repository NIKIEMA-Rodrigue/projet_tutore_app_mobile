#!/bin/bash

echo "=========================================="
echo "Waste Management App - Quick Setup"
echo "=========================================="
echo ""

# Check Python installation
if ! command -v python3 &> /dev/null; then
    echo "Error: Python 3 is not installed"
    exit 1
fi

# Check Node installation
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed"
    exit 1
fi

echo "Setting up Backend (Django)..."
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations core
python manage.py migrate

# Seed database
python manage_seed.py

echo ""
echo "Backend setup complete!"
echo "To start backend: cd backend && source venv/bin/activate && python manage.py runserver"
echo ""

cd ..

echo "Setting up Frontend (React Native)..."
cd frontend

# Install dependencies
npm install

echo ""
echo "Frontend setup complete!"
echo "To start frontend: cd frontend && npm start"
echo ""

echo "=========================================="
echo "Setup Complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Start backend: cd backend && source venv/bin/activate && python manage.py runserver"
echo "2. In another terminal, start frontend: cd frontend && npm start"
echo "3. Scan QR code with Expo Go app or use emulator"
echo ""
