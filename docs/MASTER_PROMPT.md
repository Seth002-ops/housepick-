# HousePick - Master Project Documentation

## 🏠 Project Overview

**HousePick** is a responsive online house-hunting marketplace where landlords list rental properties and tenants browse, filter, and book homes. The platform feels like online shopping but for houses, with secure payments, dashboards, and scalability into a mobile app.

**Slogan:** "Pick. Click. Move In."

---

## 🎨 Branding Guidelines

### Colors
- **Primary:** Deep Blue (#1E3A8A), Emerald Green (#10B981)
- **Accent:** Sunset Orange (#F97316), Soft Yellow (#FACC15)
- **Background:** Warm Beige (#F5F5DC), White (#FFFFFF)

### Typography
- **Font:** Poppins / Inter (modern sans-serif)
- **Logo Concept:** House icon + location pin + shopping cart, with slogan underneath

---

## 📄 Core Pages & Features

### 1. **Landing Page**
- Hero banner with search bar
- Featured listings showcase
- Value propositions (Why Choose HousePick)
- Call-to-action buttons

### 2. **Tenant Dashboard**
- Saved houses
- Booking history
- Payment receipts (digital)
- Secure messaging with landlords
- Profile management
- Notification preferences

### 3. **Landlord Dashboard**
- Property listing management
- Upload new properties with images
- Earnings tracking
- Pending payouts visualization
- Tenant inquiries & messaging
- Profile & M-PESA account settings

### 4. **Admin Dashboard**
- Commission tracking & analytics
- User management (verify/suspend accounts)
- Property review & moderation
- Transaction logs
- Dispute resolution workflow
- Platform analytics

### 5. **Property Listing Page**
- Photo gallery
- Map integration
- Price, amenities, details
- "Add to Cart" functionality
- Reviews & ratings
- Landlord contact info

### 6. **Secure Messaging**
- Tenant ↔ Landlord chat (encrypted)
- Schedule viewings
- Payment reminders
- Message history

---

## 💳 Payment Flow (Platform Wallet First)

```
Tenant → Platform Wallet (M-PESA) → Backend Split → Landlord Account
  ↓           ↓               ↓           ↓              ↓
Pay rent  Business     Secure      90% landlord   Dashboard shows
via M-PESA account    payment     10% platform     pending balance
```

### Calculation Logic
```javascript
const landlordShare = amount * 0.9;  // 90% to landlord
const platformShare = amount * 0.1;  // 10% commission
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React (web), React Native (mobile - future) |
| **Backend** | Node.js + Express |
| **Database** | MongoDB Atlas |
| **Payments** | Safaricom Daraja API (M-PESA) |
| **Auth** | JWT + Role-Based Access Control |
| **Hosting** | Vercel (frontend), Heroku/AWS (backend) |

---

## 🔒 Security Features

- ✅ Verified landlord accounts (KYC)
- ✅ Encrypted chat messages
- ✅ Digital receipts for every transaction
- ✅ Dispute resolution workflow
- ✅ JWT-based authentication
- ✅ Password hashing (bcrypt)
- ✅ CORS protection
- ✅ Rate limiting (to implement)

---

## 📊 Database Schema

### User Schema
```javascript
{
  _id: ObjectId,
  role: "tenant" | "landlord" | "admin",
  name: String,
  email: String (unique),
  phone: String,
  passwordHash: String,
  mpesaNumber: String,
  verified: Boolean,
  profileImage: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Property Schema
```javascript
{
  _id: ObjectId,
  landlordId: ObjectId (ref: User),
  title: String,
  description: String,
  location: String,
  price: Number,
  images: [String],
  amenities: [String],
  bedrooms: Number,
  bathrooms: Number,
  available: Boolean,
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Transaction Schema
```javascript
{
  _id: ObjectId,
  tenantId: ObjectId (ref: User),
  landlordId: ObjectId (ref: User),
  propertyId: ObjectId (ref: Property),
  amount: Number,
  landlordShare: Number,
  platformShare: Number,
  status: "pending" | "completed" | "failed",
  mpesaTransactionId: String,
  receiptNumber: String,
  createdAt: Date,
  completedAt: Date
}
```

### Message Schema
```javascript
{
  _id: ObjectId,
  senderId: ObjectId (ref: User),
  receiverId: ObjectId (ref: User),
  content: String,
  encrypted: Boolean,
  read: Boolean,
  createdAt: Date
}
```

---

## 🔗 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register tenant/landlord/admin |
| POST | `/api/auth/login` | Login, return JWT token |

### Properties
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/properties` | Fetch all available listings |
| GET | `/api/properties/:id` | Get single property details |
| POST | `/api/properties` | Add new property (landlord) |
| PUT | `/api/properties/:id` | Update property (landlord) |
| DELETE | `/api/properties/:id` | Remove property (landlord) |

### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/payments/initiate` | Tenant pays rent → platform wallet |
| POST | `/api/payments/withdraw` | Landlord requests payout (M-PESA B2C) |
| GET | `/api/payments/history/:userId` | Get transaction history |

### Dashboards
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/tenant` | Tenant bookings + receipts |
| GET | `/api/dashboard/landlord` | Earnings + pending payouts |
| GET | `/api/dashboard/admin` | Commission + analytics |

---

## 📁 Project Structure

```
HousePick/
├── frontend/
│   ├── index.html
│   ├── /pages
│   │   ├── tenant-dashboard.html
│   │   ├── landlord-dashboard.html
│   │   ├── admin-dashboard.html
│   │   ├── login.html
│   │   └── register.html
│   ├── /css
│   │   └── style.css (responsive, branded)
│   ├── /js
│   │   ├── app.js (main app logic)
│   │   └── dashboard.js (dashboard utilities)
│   ├── /images
│   └── /components
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── /routes
│   │   ├── auth.js
│   │   ├── properties.js
│   │   ├── payments.js
│   │   └── dashboards.js
│   ├── /models
│   │   ├── User.js
│   │   ├── Property.js
│   │   ├── Transaction.js
│   │   └── Message.js
│   ├── /middleware
│   │   └── auth.js (JWT verification)
│   └── /config
│       └── README.md
│
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── SETUP_GUIDE.md
│   ├── SECURITY.md
│   └── DEPLOYMENT.md
│
└── README.md
```

---

## 🚀 Getting Started

### Frontend Setup
```bash
cd frontend
# Open index.html in browser or use:
python -m http.server 8000
# Visit http://localhost:8000
```

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your credentials
npm run dev
# Server runs on http://localhost:3000
```

---

## 🔄 Development Workflow

1. **Clone Repository** → `git clone <repo-url>`
2. **Install Dependencies** → `npm install` (frontend & backend)
3. **Configure Environment** → Copy `.env.example` to `.env`
4. **Start Backend** → `npm run dev` (backend folder)
5. **Start Frontend** → Open `index.html` or run local server
6. **Test API** → Use Postman or cURL
7. **Deploy** → See DEPLOYMENT.md

---

## 📈 Future Expansion

- [ ] Push notifications (React Native)
- [ ] Offline saved listings
- [ ] AI-powered recommendations
- [ ] Virtual tours (360° images/video)
- [ ] Subscription tiers for landlords (premium visibility)
- [ ] Rating & review system
- [ ] Advanced search filters
- [ ] Mobile app (React Native)
- [ ] Admin dispute resolution dashboard
- [ ] Analytics reporting

---

## 🤝 Team Roles & Responsibilities

| Role | Responsibilities |
|------|------------------|
| **Frontend Dev** | HTML/CSS/JS, responsive design, UI/UX |
| **Backend Dev** | Node.js/Express, MongoDB, API design |
| **DevOps/Deployment** | Hosting, CI/CD, monitoring |
| **QA/Testing** | Test coverage, bug reporting |
| **Project Manager** | Timeline, documentation, coordination |

---

## 📞 Support & Contact

For issues, feature requests, or contributions:
- Create an issue in the repository
- Email: support@housepick.com
- Slack: #housepick-dev

---

## 📜 License

MIT License - Feel free to use, modify, and distribute.

---

**Last Updated:** June 2026
**Version:** 1.0.0
**Status:** Development Phase ✨
