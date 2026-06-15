# HousePick API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Register User
**POST** `/auth/register`

Request body:
```json
{
  "role": "tenant|landlord|admin",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+254712345678",
  "mpesaNumber": "+254712345678",
  "password": "securePassword123"
}
```

Response (201):
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "tenant"
  }
}
```

### Login User
**POST** `/auth/login`

Request body:
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

Response (200):
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "tenant"
  }
}
```

---

## 🏠 Property Endpoints

### Get All Properties
**GET** `/properties`

Query parameters (optional):
- `location`: Filter by location
- `minPrice`: Minimum price
- `maxPrice`: Maximum price
- `available`: true/false

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "landlordId": "507f1f77bcf86cd799439012",
    "title": "Modern 2BR Apartment",
    "description": "Beautiful apartment in Kilimani",
    "location": "Nairobi, Kilimani",
    "price": 45000,
    "images": ["image1.jpg", "image2.jpg"],
    "amenities": ["WiFi", "Parking", "Gym"],
    "available": true,
    "createdAt": "2026-06-10T10:30:00Z"
  }
]
```

### Get Single Property
**GET** `/properties/:id`

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "landlordId": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "John Landlord",
    "phone": "+254712345678",
    "email": "john@example.com"
  },
  "title": "Modern 2BR Apartment",
  "description": "Beautiful apartment in Kilimani",
  "location": "Nairobi, Kilimani",
  "price": 45000,
  "images": ["image1.jpg"],
  "amenities": ["WiFi", "Parking"],
  "bedrooms": 2,
  "bathrooms": 2,
  "available": true
}
```

### Create Property (Landlord Only)
**POST** `/properties`

Headers:
```
Authorization: Bearer <landlord_token>
```

Request body:
```json
{
  "title": "Modern 2BR Apartment",
  "description": "Beautiful apartment",
  "location": "Nairobi, Kilimani",
  "price": 45000,
  "amenities": ["WiFi", "Parking", "Gym"],
  "bedrooms": 2,
  "bathrooms": 2
}
```

Response (201):
```json
{
  "message": "Property created successfully",
  "property": {
    "_id": "507f1f77bcf86cd799439011",
    "landlordId": "507f1f77bcf86cd799439012",
    "title": "Modern 2BR Apartment",
    ...
  }
}
```

### Update Property (Landlord Only)
**PUT** `/properties/:id`

Headers:
```
Authorization: Bearer <landlord_token>
```

Request body (partial):
```json
{
  "price": 50000,
  "available": false
}
```

Response (200):
```json
{
  "message": "Property updated successfully",
  "property": {...}
}
```

### Delete Property (Landlord Only)
**DELETE** `/properties/:id`

Headers:
```
Authorization: Bearer <landlord_token>
```

Response (200):
```json
{
  "message": "Property deleted successfully"
}
```

---

## 💳 Payment Endpoints

### Initiate Payment (Tenant Only)
**POST** `/payments/initiate`

Headers:
```
Authorization: Bearer <tenant_token>
```

Request body:
```json
{
  "landlordId": "507f1f77bcf86cd799439012",
  "propertyId": "507f1f77bcf86cd799439011",
  "amount": 45000,
  "mpesaPhone": "+254712345678"
}
```

Response (201):
```json
{
  "message": "Payment initiated",
  "transaction": {
    "_id": "507f1f77bcf86cd799439013",
    "tenantId": "507f1f77bcf86cd799439010",
    "landlordId": "507f1f77bcf86cd799439012",
    "amount": 45000,
    "landlordShare": 40500,
    "platformShare": 4500,
    "status": "pending"
  }
}
```

### Withdraw Funds (Landlord Only)
**POST** `/payments/withdraw`

Headers:
```
Authorization: Bearer <landlord_token>
```

Request body:
```json
{
  "amount": 40500,
  "mpesaNumber": "+254712345678"
}
```

Response (200):
```json
{
  "message": "Withdrawal request submitted",
  "estimatedTime": "1-2 hours"
}
```

### Get Payment History
**GET** `/payments/history/:userId`

Headers:
```
Authorization: Bearer <token>
```

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "tenantId": {"_id": "...", "name": "Jane Tenant"},
    "landlordId": {"_id": "...", "name": "John Landlord"},
    "amount": 45000,
    "landlordShare": 40500,
    "status": "completed",
    "createdAt": "2026-06-10T10:30:00Z"
  }
]
```

---

## 📊 Dashboard Endpoints

### Get Tenant Dashboard
**GET** `/dashboard/tenant`

Headers:
```
Authorization: Bearer <tenant_token>
```

Response (200):
```json
{
  "bookings": [
    {
      "_id": "...",
      "propertyId": {...},
      "landlordId": {...},
      "amount": 45000,
      "status": "completed"
    }
  ],
  "totalSpent": 135000,
  "bookingCount": 3
}
```

### Get Landlord Dashboard
**GET** `/dashboard/landlord`

Headers:
```
Authorization: Bearer <landlord_token>
```

Response (200):
```json
{
  "totalEarned": 406500,
  "thisMonth": 40500,
  "propertyCount": 5,
  "transactionCount": 12,
  "properties": [...],
  "recentTransactions": [...]
}
```

### Get Admin Dashboard
**GET** `/dashboard/admin`

Headers:
```
Authorization: Bearer <admin_token>
```

Response (200):
```json
{
  "totalCommission": 54000,
  "thisMonth": 4500,
  "transactionCount": 120,
  "pendingPayouts": 8
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "All fields are required"
}
```

### 401 Unauthorized
```json
{
  "error": "No authentication token, access denied"
}
```

### 403 Forbidden
```json
{
  "error": "Access denied"
}
```

### 404 Not Found
```json
{
  "error": "Property not found"
}
```

### 500 Server Error
```json
{
  "error": "Internal server error message"
}
```

---

## Rate Limiting (To Implement)

- 100 requests per 15 minutes per IP
- 1000 requests per hour per authenticated user

---

## Testing the API

### Using cURL
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"role":"tenant","name":"John","email":"john@example.com","phone":"+254712345678","mpesaNumber":"+254712345678","password":"pass123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'

# Get Properties
curl -X GET http://localhost:3000/api/properties
```

### Using Postman
1. Import the endpoints above
2. Set Authorization header to Bearer <token>
3. Test each endpoint

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-06-10 | Initial API release |

---

**Last Updated:** June 2026
