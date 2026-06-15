# HousePick Setup Guide

## Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn
- Git

---

## 🔧 Backend Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create Environment File
```bash
cp .env.example .env
```

### 4. Configure Environment Variables
Edit `.env` and update:
```env
MONGODB_URI=mongodb://localhost:27017/housepick
JWT_SECRET=your-secure-secret-key-here
PORT=3000
SAFARICOM_CONSUMER_KEY=your-key
SAFARICOM_CONSUMER_SECRET=your-secret
SAFARICOM_BUSINESS_ACCOUNT=your-code
SAFARICOM_PASSKEY=your-passkey
```

### 5. MongoDB Connection

**Option A: Local MongoDB**
```bash
# Install MongoDB Community Edition
# macOS: brew install mongodb-community
# Windows: Download from mongodb.com
# Linux: apt-get install mongodb

# Start MongoDB
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update MONGODB_URI in `.env`

### 6. Start Backend Server
```bash
npm run dev
```

Expected output:
```
MongoDB connected
HousePick Backend running on port 3000
```

Test the server:
```bash
curl http://localhost:3000/api/health
```

Response:
```json
{"status": "HousePick Backend is running"}
```

---

## 🎨 Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Start Local Server

**Option A: Python Built-in Server**
```bash
python -m http.server 8000
# Open http://localhost:8000
```

**Option B: Node.js http-server**
```bash
npm install -g http-server
http-server -p 8000
# Open http://localhost:8000
```

**Option C: Direct Browser**
- Open `index.html` directly in your browser
- Or drag-and-drop into browser

### 3. Access the Application
```
Frontend: http://localhost:8000
Backend API: http://localhost:3000/api
```

---

## 📝 First Time Setup Checklist

- [ ] Clone repository
- [ ] Install Node.js and npm
- [ ] Set up MongoDB
- [ ] Configure backend `.env`
- [ ] Run `npm install` in backend
- [ ] Start backend with `npm run dev`
- [ ] Start frontend server
- [ ] Test login page
- [ ] Create test account (register)
- [ ] Test property listing

---

## 🧪 Testing the Application

### 1. Test User Registration
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "role": "tenant",
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+254712345678",
    "mpesaNumber": "+254712345678",
    "password": "password123"
  }'
```

### 2. Test User Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 3. Test Property Listing
```bash
curl http://localhost:3000/api/properties
```

### 4. Create Test Property (as Landlord)
```bash
curl -X POST http://localhost:3000/api/properties \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "title": "Test Property",
    "description": "A test property",
    "location": "Test Location",
    "price": 50000,
    "amenities": ["WiFi", "Parking"]
  }'
```

---

## 📱 Frontend Testing Guide

### Demo Credentials
```
Email: demo@housepick.com
Password: demo123
```

### Test Workflows

**As Tenant:**
1. Go to http://localhost:8000
2. Click "Tenant" → Login
3. Browse properties
4. Add to cart
5. View dashboard

**As Landlord:**
1. Go to http://localhost:8000/pages/login.html
2. Select "Landlord" role
3. Login with credentials
4. Upload a property
5. Check earnings dashboard

**As Admin:**
1. Login with Admin role
2. View analytics
3. Manage users
4. Track transactions

---

## 🐛 Troubleshooting

### MongoDB Connection Error
**Error:** `MongooseServerSelectionError`

**Solution:**
```bash
# Ensure MongoDB is running
mongod

# Or check MongoDB Atlas connection string
# Verify MONGODB_URI in .env is correct
```

### Backend Port Already in Use
**Error:** `EADDRINUSE: address already in use :::3000`

**Solution:**
```bash
# Change port in .env
PORT=3001

# Or kill the process using port 3000
lsof -i :3000
kill -9 <PID>
```

### CORS Error
**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
- Backend CORS is already configured
- Ensure frontend URL matches `FRONTEND_URL` in `.env`

### Module Not Found
**Error:** `Cannot find module 'express'`

**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

---

## 🚀 Development Workflow

### Terminal 1: Start Backend
```bash
cd backend
npm run dev
```

### Terminal 2: Start Frontend
```bash
cd frontend
python -m http.server 8000
```

### Terminal 3: Monitor Logs (Optional)
```bash
tail -f backend/logs.txt
```

---

## 📚 Useful Commands

```bash
# Install specific package
npm install package-name

# Update all packages
npm update

# Remove node_modules and reinstall
npm ci

# Run tests (when configured)
npm test

# Build for production
npm run build

# Development with auto-reload
npm run dev
```

---

## 🔗 Useful Links

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT.io](https://jwt.io/)
- [Safaricom Daraja API](https://developer.safaricom.co.ke/)

---

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review error messages carefully
3. Check console logs in backend and browser
4. Search GitHub issues
5. Contact support team

---

**Last Updated:** June 2026
**Status:** Active Development ✨
