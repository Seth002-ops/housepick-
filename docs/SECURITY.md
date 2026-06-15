# HousePick Security Guidelines

## 🔒 Security Overview

HousePick implements multi-layer security to protect user data, transactions, and privacy.

---

## 🔐 Authentication & Authorization

### JWT (JSON Web Tokens)
- **Token Expiration:** 7 days
- **Algorithm:** HS256
- **Payload:** User ID, Role, Timestamp
- **Storage:** Browser localStorage (frontend)

### Password Security
- **Hashing Algorithm:** bcrypt (10 rounds)
- **Minimum Length:** 8 characters
- **Requirements:** 
  - At least 1 uppercase letter
  - At least 1 number
  - At least 1 special character

### Role-Based Access Control (RBAC)
```
Roles:
├── Tenant
│   ├── Browse properties
│   ├── Save listings
│   ├── Make payments
│   ├── Message landlords
│   └── View receipts
├── Landlord
│   ├── Upload properties
│   ├── Track earnings
│   ├── Withdraw funds
│   ├── Message tenants
│   └── Manage bookings
└── Admin
    ├── View all transactions
    ├── Manage users
    ├── Resolve disputes
    ├── View analytics
    └── Moderate content
```

---

## 💳 Payment Security

### M-PESA Integration
- **API:** Safaricom Daraja API
- **Encryption:** TLS 1.2+
- **Callback Validation:** Signature verification
- **Transaction Verification:** Double-check status

### Payment Flow
1. Tenant initiates payment
2. Backend creates pending transaction
3. M-PESA payment processed
4. Callback received and verified
5. Transaction marked as completed
6. Funds available to landlord

### Fraud Prevention
- [ ] Duplicate transaction detection
- [ ] Amount limits per transaction
- [ ] Daily payment limits per user
- [ ] Suspicious activity alerts
- [ ] User verification (KYC)

---

## 🛡️ Data Protection

### Encryption
- **In Transit:** HTTPS/TLS 1.2+
- **At Rest:** MongoDB encryption at application level
- **Sensitive Fields:** 
  - Password hashes (bcrypt)
  - M-PESA numbers (encrypted)
  - Chat messages (encrypted)

### Data Retention
- **User Data:** Until account deletion
- **Transactions:** 7 years (legal requirement)
- **Chat Messages:** Until user deletion
- **Logs:** 90 days

### GDPR Compliance
- [ ] Data export functionality
- [ ] Account deletion (right to be forgotten)
- [ ] Privacy policy page
- [ ] Cookie consent
- [ ] Data usage transparency

---

## 🔑 API Security

### Rate Limiting
```
- 100 requests per 15 minutes per IP
- 1000 requests per hour per authenticated user
- 500 requests per minute for payments API
```

### CORS Policy
```javascript
// Allowed Origins
- http://localhost:3000 (dev)
- http://localhost:8000 (dev)
- https://housepick.com (production)
- https://www.housepick.com (production)
```

### Input Validation
- All inputs validated server-side
- SQL injection prevention (MongoDB)
- XSS protection (sanitized output)
- CSRF tokens for state-changing requests

### API Keys
- [ ] Implement API key for third-party integrations
- [ ] Rotate keys every 90 days
- [ ] Monitor key usage
- [ ] Revoke compromised keys immediately

---

## 🚨 Verified Accounts

### Landlord Verification Process
1. **Email Verification:** Click link in email
2. **Phone Verification:** OTP via SMS
3. **ID Verification:** Upload government ID
4. **Address Verification:** Utility bill or lease
5. **Background Check:** (Optional) Third-party service

### Tenant Verification
- Email verification (required)
- Phone verification (optional)
- Payment method verification (via transaction)

### Verification Statuses
```
- Unverified: Limited access
- Email Verified: Can browse, save
- Phone Verified: Can message
- Fully Verified: All features
- Suspended: Account locked
- Banned: Permanent restriction
```

---

## 🔍 Monitoring & Logging

### Log Events
- User registration
- User login/logout
- Property uploads
- Payment transactions
- Failed login attempts
- Account suspensions
- Admin actions
- API errors

### Alert Triggers
- [ ] 5 failed login attempts → Temporary lock
- [ ] High transaction amount (>500k Ksh)
- [ ] Multiple rapid payments
- [ ] Suspicious location/device
- [ ] Price anomalies

### Log Storage
- Location: Secure cloud storage
- Retention: 90 days (searchable), then archived
- Access: Admin only
- Encryption: AES-256

---

## 🛡️ Secure Messaging

### Chat Security
- **Encryption:** End-to-end encryption (AES-256)
- **Transport:** HTTPS/TLS
- **Message Deletion:** User can delete messages
- **Reporting:** Users can report abusive messages

### Message Content Rules
- [ ] No illegal content
- [ ] No external links (prevent phishing)
- [ ] No phone numbers (use platform)
- [ ] Character limit: 5000
- [ ] Rate limit: 50 messages per hour

---

## 🔄 Dispute Resolution

### Dispute Types
1. **Payment Not Received:** Tenant paid but landlord claims no receipt
2. **Property Misrepresentation:** Photos/description don't match
3. **Refund Disputes:** Tenant requests refund
4. **Damage Claims:** Landlord claims property damage

### Resolution Process
1. User files dispute with evidence
2. Admin reviews case (24-48 hours)
3. Evidence gathered from both parties
4. Decision made based on platform policy
5. Resolution documented

### Appeals
- User can appeal within 7 days
- Escalated to senior admin
- Final decision is binding

---

## 🔑 Secrets Management

### Environment Variables
```
# NEVER commit to version control:
- MONGODB_URI
- JWT_SECRET
- SAFARICOM_CONSUMER_KEY
- SAFARICOM_CONSUMER_SECRET
- API_KEYS
- DATABASE_PASSWORD
```

### Secret Storage
- Use `.env` file (git-ignored)
- Use environment variables in production
- Use AWS Secrets Manager or HashiCorp Vault
- Rotate secrets quarterly

---

## 🚀 Production Security Checklist

- [ ] Enable HTTPS/TLS
- [ ] Set strong CORS policy
- [ ] Implement rate limiting
- [ ] Enable database encryption
- [ ] Set up monitoring & alerts
- [ ] Configure backups (daily)
- [ ] Enable audit logging
- [ ] Update dependencies regularly
- [ ] Run security scans
- [ ] Implement WAF (Web Application Firewall)
- [ ] Set up DDoS protection
- [ ] Test disaster recovery
- [ ] Security training for team
- [ ] Incident response plan
- [ ] Bug bounty program

---

## 🐛 Vulnerability Reporting

### Report Security Issues
- **Email:** security@housepick.com
- **Do NOT:** Open public issues
- **Include:**
  - Vulnerability description
  - Steps to reproduce
  - Potential impact
  - Your contact information

### Responsible Disclosure
- 90-day disclosure deadline
- We'll work with you to verify and fix
- Credit in security advisory (if desired)
- Bug bounty rewards available

---

## 📚 Security Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [MongoDB Security](https://docs.mongodb.com/manual/security/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [Safaricom Security](https://developer.safaricom.co.ke/security)

---

## 📝 Updates & Patches

- Security updates: Applied immediately
- Dependency updates: Monthly
- Major releases: Quarterly
- Patch releases: As needed
- End-of-life: 2 years from release

---

**Last Updated:** June 2026
**Security Officer:** [TBD]
**Next Review:** December 2026
