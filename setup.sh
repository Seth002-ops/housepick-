#!/bin/bash

# HousePick Project Quick Start Script
# This script sets up the entire HousePick project locally

echo "🏠 HousePick - Quick Start Setup"
echo "================================"
echo ""

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install from https://nodejs.org/"
    exit 1
fi

if ! command -v git &> /dev/null; then
    echo "❌ Git not found. Please install from https://git-scm.com/"
    exit 1
fi

echo "✅ Node.js: $(node --version)"
echo "✅ npm: $(npm --version)"
echo ""

# Setup Backend
echo "🔧 Setting up Backend..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "  📦 Installing dependencies..."
    npm install
else
    echo "  ✅ Dependencies already installed"
fi

if [ ! -f ".env" ]; then
    echo "  📝 Creating .env file..."
    cp .env.example .env
    echo "  ⚠️  Please update .env with your configuration"
else
    echo "  ✅ .env file exists"
fi

cd ..

# Setup Frontend
echo ""
echo "🎨 Frontend is ready (HTML/CSS/JS)"
echo "  📁 Location: ./frontend/"
echo "  🌐 Open index.html in browser to view"

# Final instructions
echo ""
echo "================================"
echo "✨ Setup Complete!"
echo "================================"
echo ""
echo "📖 Next Steps:"
echo "  1. Update backend/.env with your configuration"
echo "  2. Start MongoDB (local or use Atlas)"
echo "  3. Start backend: cd backend && npm run dev"
echo "  4. Start frontend: cd frontend && python -m http.server 8000"
echo "  5. Open http://localhost:8000 in browser"
echo ""
echo "📚 Documentation:"
echo "  • README.md - Project overview"
echo "  • docs/SETUP_GUIDE.md - Detailed setup instructions"
echo "  • docs/API_DOCUMENTATION.md - API endpoints"
echo "  • docs/SECURITY.md - Security guidelines"
echo ""
echo "💡 Tips:"
echo "  • Use 'npm run dev' for development with auto-reload"
echo "  • Use 'npm start' for production"
echo "  • Check logs for errors: backend/logs.txt"
echo ""
echo "Happy developing! 🚀"
