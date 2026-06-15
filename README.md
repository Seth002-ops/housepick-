# HousePick - Master Project

> **Pick. Click. Move In.** 🏠

An innovative online house-hunting marketplace where landlords list rental properties and tenants browse, filter, and book homes with secure payments and verified accounts.

## ✨ Features

- 🏠 **Property Listings** - Landlords can upload and manage properties
- 🔍 **Smart Search** - Filter properties by location, price, and amenities
- 💳 **Secure Payments** - M-PESA integration with verified transactions
- 📊 **Dashboards** - Tenant, Landlord, and Admin dashboards
- 💬 **Secure Messaging** - Encrypted chat between tenants and landlords
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🔒 **Role-Based Access** - Separate interfaces for tenants, landlords, and admins

---

## 🎨 Branding

| Element | Value |
|---------|-------|
| **Slogan** | Pick. Click. Move In. |
| **Primary Color** | Deep Blue (#1E3A8A) |
| **Secondary Color** | Emerald Green (#10B981) |
| **Accent Color** | Sunset Orange (#F97316) |
| **Font** | Poppins / Inter |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | HTML5, CSS3, JavaScript (React-ready) |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB |
| **Payments** | Safaricom Daraja API (M-PESA) |
| **Authentication** | JWT |
| **Hosting** | Vercel (frontend), Heroku/AWS (backend) |

---

## 📁 Project Structure

```
HousePick/
├── frontend/                 # Web UI
│   ├── index.html           # Landing page
│   ├── /pages               # Dashboard pages
│   ├── /css/style.css       # Responsive styling
│   ├── /js                  # Frontend logic
│   └── /images              # Assets
│
├── backend/                 # API & Server
│   ├── server.js            # Express app
│   ├── /routes              # API endpoints
│   ├── /models              # MongoDB schemas
│   ├── /middleware          # Auth & validation
│   └── .env.example         # Config template
│
├── docs/                    # Documentation
│   ├── MASTER_PROMPT.md     # Full specification
│   ├── API_DOCUMENTATION.md # Endpoint reference
│   ├── SETUP_GUIDE.md       # Installation guide
│   ├── SECURITY.md          # Security guidelines
│   └── DEPLOYMENT.md        # Deployment options
│
└── README.md                # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

### Frontend Setup
```bash
cd frontend
python -m http.server 8000
# Open http://localhost:8000 in browser
```

---

## 📖 Documentation

- **[Master Prompt](docs/MASTER_PROMPT.md)** - Complete project specification
- **[API Documentation](docs/API_DOCUMENTATION.md)** - All endpoints & examples
- **[Setup Guide](docs/SETUP_GUIDE.md)** - Installation & configuration
- **[Security Guide](docs/SECURITY.md)** - Security implementation
- **[Deployment Guide](docs/DEPLOYMENT.md)** - Production deployment

---

## 🔐 Core Features

### For Tenants
✅ Browse property listings  
✅ Save favorite properties  
✅ Secure payment processing  
✅ View booking history  
✅ Digital receipts  
✅ Message landlords  
✅ Schedule viewings  

### For Landlords
✅ Upload & manage properties  
✅ Track earnings  
✅ Withdraw funds via M-PESA  
✅ Message tenants  
✅ View property analytics  
✅ Manage bookings  

### For Admins
✅ View platform analytics  
✅ Manage users & disputes  
✅ Track commissions  
✅ Review properties  
✅ Monitor transactions  
✅ System configuration  

---

## 💳 Payment Flow

```
Tenant Payment (Ksh 45,000)
        ↓
Platform Wallet (M-PESA)
        ↓
Split Transaction
        ├─ Landlord: 90% (Ksh 40,500)
        └─ Platform: 10% (Ksh 4,500)
        ↓
Available in Dashboard
```

---

## 📊 Database Schema

**Users** - Tenants, Landlords, Admins  
**Properties** - Listings with details & images  
**Transactions** - Payment records & history  
**Messages** - Encrypted chat between users  

---

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - User login

### Properties
- `GET /api/properties` - Browse listings
- `GET /api/properties/:id` - View property
- `POST /api/properties` - Create property
- `PUT /api/properties/:id` - Edit property
- `DELETE /api/properties/:id` - Delete property

### Payments
- `POST /api/payments/initiate` - Make payment
- `POST /api/payments/withdraw` - Withdraw funds
- `GET /api/payments/history/:userId` - Transaction history

### Dashboards
- `GET /api/dashboard/tenant` - Tenant dashboard
- `GET /api/dashboard/landlord` - Landlord dashboard
- `GET /api/dashboard/admin` - Admin dashboard

---

## 🧪 Test Credentials

```
Email: demo@housepick.com
Password: demo123
```

---

## 🚨 Security

- ✅ JWT-based authentication
- ✅ Password hashing (bcrypt)
- ✅ Verified accounts
- ✅ Encrypted messages
- ✅ HTTPS/TLS
- ✅ CORS protection
- ✅ Rate limiting
- ✅ Transaction verification

---

## 🎯 Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Virtual property tours (360°)
- [ ] AI recommendations
- [ ] Advanced analytics
- [ ] Rating & reviews
- [ ] Subscription tiers
- [ ] Push notifications
- [ ] Offline functionality

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📜 License

MIT License - Feel free to use, modify, and distribute.

---

## 📞 Support & Contact

- **Email:** support@housepick.com
- **Issues:** GitHub Issues
- **Documentation:** See `/docs` folder

---

## 👥 Team

- **Frontend Dev:** [TBD]
- **Backend Dev:** [TBD]
- **DevOps:** [TBD]
- **Project Manager:** [TBD]

---

## 📅 Roadmap

| Phase | Timeline | Status |
|-------|----------|--------|
| **v1.0** | Q2 2026 | 🔄 In Progress |
| **v1.1** | Q3 2026 | 📋 Planned |
| **v2.0** | Q4 2026 | 📋 Planned |
| **Mobile App** | 2027 | 📋 Future |

---

**Last Updated:** June 11, 2026  
**Version:** 1.0.0-beta  
**Status:** 🚀 Development Phase  

---

Made with ❤️ by the HousePick Team
