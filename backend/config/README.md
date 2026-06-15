# HousePick Backend Configuration

This folder contains environment configuration files.

## Environment Variables (.env)

Create a `.env` file with the following variables:

```
# Database
MONGODB_URI=mongodb://localhost:27017/housepick

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server
PORT=3000
NODE_ENV=development

# M-PESA Daraja API (Safaricom)
SAFARICOM_CONSUMER_KEY=your-consumer-key
SAFARICOM_CONSUMER_SECRET=your-consumer-secret
SAFARICOM_BUSINESS_ACCOUNT=your-business-code
SAFARICOM_PASSKEY=your-passkey

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

## Database Setup

1. Install MongoDB locally or use MongoDB Atlas
2. Create a database called `housepick`
3. Update MONGODB_URI in .env

## Security Notes

- Never commit .env file to version control
- Use strong JWT_SECRET in production
- Store sensitive credentials securely
- Implement rate limiting in production
