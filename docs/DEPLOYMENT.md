# HousePick Deployment Guide

## 🚀 Deployment Overview

HousePick can be deployed to multiple platforms. Choose based on your needs.

---

## 📋 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database migrations complete
- [ ] SSL certificate obtained
- [ ] Backups configured
- [ ] Monitoring enabled
- [ ] Security scan passed
- [ ] Documentation updated

---

## 🌐 Frontend Deployment

### Option 1: Vercel (Recommended)

**Step 1: Prepare Project**
```bash
cd frontend
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
# Follow prompts
```

**Step 3: Configure Environment**
- Set REACT_APP_API_URL in Vercel settings
- Enable automatic deployments from Git

**Step 4: Set Custom Domain**
- Go to Vercel dashboard
- Settings → Domains
- Add your domain
- Update DNS records

### Option 2: Netlify

**Step 1: Connect Repository**
- Go to netlify.com
- Connect GitHub account
- Select repository

**Step 2: Configure Build**
```
Build command: npm run build (if using React)
Publish directory: frontend/
```

**Step 3: Set Environment Variables**
- Production → Environment
- Add API endpoint

### Option 3: GitHub Pages (Static)

**Step 1: Create gh-pages Branch**
```bash
cd frontend
git checkout -b gh-pages
```

**Step 2: Deploy**
```bash
npm install gh-pages --save-dev
```

**Step 3: Update package.json**
```json
{
  "homepage": "https://yourusername.github.io/housepick",
  "scripts": {
    "deploy": "gh-pages -d build"
  }
}
```

---

## 🔧 Backend Deployment

### Option 1: Heroku

**Step 1: Install Heroku CLI**
```bash
# macOS
brew install heroku/brew/heroku

# Windows
# Download from heroku.com
```

**Step 2: Login**
```bash
heroku login
```

**Step 3: Create App**
```bash
cd backend
heroku create housepick-api
```

**Step 4: Configure Environment Variables**
```bash
heroku config:set MONGODB_URI="mongodb+srv://..."
heroku config:set JWT_SECRET="your-secret"
heroku config:set SAFARICOM_CONSUMER_KEY="key"
# ... other variables
```

**Step 5: Deploy**
```bash
git push heroku main
```

**Step 6: View Logs**
```bash
heroku logs --tail
```

### Option 2: AWS EC2

**Step 1: Launch EC2 Instance**
- Instance type: t2.micro (free tier)
- OS: Ubuntu 20.04 LTS
- Security group: Allow SSH, HTTP, HTTPS

**Step 2: Connect to Instance**
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

**Step 3: Install Dependencies**
```bash
sudo apt update
sudo apt install node.js npm git

# Install MongoDB
sudo apt install mongodb
```

**Step 4: Clone and Setup**
```bash
git clone your-repo-url
cd backend
npm install
```

**Step 5: Configure Environment**
```bash
cp .env.example .env
# Edit .env with your values
```

**Step 6: Start Application**
```bash
npm start

# Or use PM2 for persistence
npm install -g pm2
pm2 start server.js
pm2 startup
pm2 save
```

### Option 3: DigitalOcean App Platform

**Step 1: Connect Repository**
- Go to DigitalOcean
- Apps → Create App
- Select GitHub repository

**Step 2: Configure**
- Environment: Node.js
- Build command: `npm install`
- Run command: `npm start`

**Step 3: Set Environment Variables**
- Add MONGODB_URI, JWT_SECRET, etc.

**Step 4: Deploy**
- Click Deploy
- Wait for build to complete

---

## 🗄️ Database Deployment

### MongoDB Atlas (Cloud)

**Step 1: Create Cluster**
1. Go to mongodb.com/cloud/atlas
2. Create account
3. Create M0 free cluster

**Step 2: Get Connection String**
```
mongodb+srv://username:password@cluster.mongodb.net/housepick
```

**Step 3: Update Backend**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/housepick
```

**Step 4: Security**
- [ ] Enable IP whitelist
- [ ] Use strong password
- [ ] Enable authentication
- [ ] Regular backups

### Self-Hosted MongoDB

**Step 1: Install MongoDB Server**
```bash
# Ubuntu
sudo apt install mongodb-server

# Start service
sudo systemctl start mongodb
```

**Step 2: Create Database**
```bash
mongo
> use housepick
> db.createUser({user:"admin", pwd:"password", roles:["dbOwner"]})
```

**Step 3: Configure Connection**
```env
MONGODB_URI=mongodb://admin:password@localhost:27017/housepick
```

---

## 🔒 SSL/TLS Certificate

### Using Let's Encrypt (Free)

**Step 1: Install Certbot**
```bash
sudo apt install certbot python3-certbot-nginx
```

**Step 2: Generate Certificate**
```bash
sudo certbot certonly --standalone -d yourdomain.com
```

**Step 3: Configure in Nginx**
```nginx
server {
    listen 443 ssl;
    server_name yourdomain.com;
    
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    # ... rest of config
}
```

---

## 📊 Monitoring & Maintenance

### Application Monitoring
```bash
# PM2 Monitoring
pm2 install pm2-auto-pull
pm2 save

# View metrics
pm2 monit
```

### Health Checks
```bash
# Add to cron job (every 5 minutes)
*/5 * * * * curl -f http://localhost:3000/api/health || systemctl restart housepick
```

### Log Rotation
```bash
# Configure logrotate
sudo nano /etc/logrotate.d/housepick

/var/log/housepick/*.log {
    daily
    rotate 7
    compress
    delaycompress
    notifempty
}
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

**File: `.github/workflows/deploy.yml`**
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install Dependencies
        run: npm install
      
      - name: Run Tests
        run: npm test
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 🚨 Disaster Recovery

### Backup Strategy
- **Database:** Daily backups to S3
- **Code:** Git repository (GitHub)
- **Configuration:** Encrypted in vault
- **Retention:** 30 days

### Restore Procedure
```bash
# Restore from MongoDB backup
mongorestore --uri "mongodb://..." dump/

# Redeploy from Git
git clone repo
npm install
npm start
```

### RTO/RPO Targets
- **RTO:** 1 hour (Recovery Time Objective)
- **RPO:** 1 day (Recovery Point Objective)

---

## 📈 Scaling Considerations

### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Multiple backend instances
- Session storage in Redis
- Database connection pooling

### Vertical Scaling
- Increase instance size
- Add more RAM/CPU
- Database optimization

### Optimization
- Enable caching (Redis)
- CDN for static assets (Cloudflare)
- Database indexing
- API response compression

---

## 🎯 Production Environment Variables

```env
# Security
NODE_ENV=production
JWT_SECRET=very-secure-random-string-min-32-chars

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/housepick

# Safaricom
SAFARICOM_CONSUMER_KEY=production-key
SAFARICOM_CONSUMER_SECRET=production-secret
SAFARICOM_BUSINESS_ACCOUNT=production-code
SAFARICOM_PASSKEY=production-passkey

# Frontend
FRONTEND_URL=https://housepick.com

# Server
PORT=3000
LOG_LEVEL=info

# Email (for notifications)
EMAIL_SERVICE=SendGrid
SENDGRID_API_KEY=your-key

# Monitoring
SENTRY_DSN=your-sentry-dsn
```

---

## ✅ Post-Deployment

- [ ] Test all endpoints
- [ ] Verify SSL certificate
- [ ] Check monitoring dashboards
- [ ] Review logs for errors
- [ ] Test payment integration
- [ ] Verify email notifications
- [ ] Check database backups
- [ ] Document deployment notes

---

## 🆘 Troubleshooting

### Application Won't Start
```bash
# Check logs
journalctl -u housepick -n 50

# Verify environment variables
env | grep HOUSEPICK

# Test database connection
mongo $MONGODB_URI
```

### High CPU Usage
- Check database queries
- Optimize n+1 queries
- Implement caching
- Scale horizontally

### High Memory Usage
- Memory leak detection
- Reduce connection pool size
- Enable garbage collection logging

---

## 📞 Support

- Monitoring: New Relic, Datadog, or CloudWatch
- Alerts: PagerDuty
- Incident Management: Slack integration
- Documentation: Confluence or Notion

---

**Last Updated:** June 2026
**Deployment Status:** Ready for Production ✨
**Next Review:** Every Month
