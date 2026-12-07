# Deployment Guide - Hooked On Cakes E-Commerce

This guide covers deploying the full-stack e-commerce application to production.

## Prerequisites

- Node.js v18+ installed
- MongoDB Atlas account (or self-hosted MongoDB)
- Cloudinary account (for image uploads)
- Email service credentials (Gmail, SendGrid, etc.)
- Payment gateway credentials (Razorpay/Stripe)

## Backend Deployment (Railway/Render)

### Option 1: Railway

1. **Prepare Repository**
   ```bash
   # Ensure your .env is NOT committed
   git add .gitignore
   git commit -m "Ensure .env is ignored"
   git push origin main
   ```

2. **Deploy to Railway**
   - Go to [railway.app](https://railway.app)
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Choose the `backend` folder as root

3. **Configure Environment Variables**
   Add all variables from `.env.example`:
   ```
   MONGO_URI=your_mongodb_connection_string
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   JWT_SECRET=generate_secure_random_string
   ADMIN_EMAIL=your_admin_email
   ADMIN_PASSWORD=secure_admin_password
   RAZORPAY_KEY_ID=your_razorpay_key
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   FRONTEND_URL=https://your-frontend-domain.com
   ADMIN_URL=https://your-admin-domain.com
   CORS_ORIGINS=https://your-frontend-domain.com,https://your-admin-domain.com
   PORT=5000
   ```

4. **Deploy**
   - Railway will automatically detect Node.js and deploy
   - Copy the generated URL for frontend configuration

### Option 2: Render

1. **Create Web Service**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Set Root Directory to `backend`

2. **Build & Start Commands**
   ```
   Build Command: npm install
   Start Command: npm start
   ```

3. **Add Environment Variables** (same as Railway)

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete

## Frontend Deployment (Vercel/Netlify)

### Option 1: Vercel

1. **Configure API URL**
   
   Create/update `frontend/.env`:
   ```
   VITE_API_URL=https://your-backend-url.railway.app/api
   ```

2. **Deploy to Vercel**
   ```bash
   cd frontend
   npm install -g vercel
   vercel login
   vercel
   ```

3. **Or use Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Set Framework Preset to "Vite"
   - Set Root Directory to `frontend`
   - Add environment variable: `VITE_API_URL`

### Option 2: Netlify

1. **Configure API URL**
   
   Create/update `frontend/.env`:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```

2. **Deploy**
   ```bash
   cd frontend
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod
   ```

## Admin Panel Deployment

Follow the same steps as Frontend but with the `admin` directory:

```bash
cd admin
npm install
# Update API URL in admin source code if needed
npm run build
netlify deploy --prod --dir=dist
```

## Database Setup (MongoDB Atlas)

1. **Create Cluster**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Set up database user

2. **Configure Network Access**
   - Add `0.0.0.0/0` to IP whitelist (for cloud deployment)
   - Or add specific IPs for better security

3. **Get Connection String**
   - Click "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

## Post-Deployment Checklist

### Security
- [ ] Change default admin credentials
- [ ] Enable HTTPS (automatic on Vercel/Railway)
- [ ] Review CORS settings
- [ ] Test rate limiting is working
- [ ] Verify Helmet.js security headers

### Functionality
- [ ] Test user registration/login
- [ ] Test password reset flow
- [ ] Test product browsing and search
- [ ] Test cart and checkout
- [ ] Test payment integration (test mode)
- [ ] Test email notifications
- [ ] Test admin dashboard
- [ ] Test order management

### Performance
- [ ] Enable CDN for static assets
- [ ] Optimize images (Cloudinary does this automatically)
- [ ] Set up database indexes
- [ ] Monitor API response times

## Monitoring & Logging

### Application Monitoring
- Use Railway/Render built-in logs
- Consider adding Sentry for error tracking
- Set up uptime monitoring (UptimeRobot, Pingdom)

### Database Monitoring
- MongoDB Atlas provides built-in metrics
- Set up alerts for slow queries

## Backup Strategy

1. **Database Backups**
   - MongoDB Atlas automatic backups (paid plans)
   - Or set up manual backup scripts

2. **Code Backups**
   - Regular Git commits
   - Multiple remote repositories

## Troubleshooting

### Common Issues

**CORS Errors**
```javascript
// Ensure CORS_ORIGINS includes your frontend domain
CORS_ORIGINS=https://your-app.vercel.app,https://admin-app.netlify.app
```

**Email Not Sending**
- Use App Password for Gmail (not regular password)
- Check EMAIL_HOST and EMAIL_PORT settings
- Verify email credentials

**Payment Gateway Errors**
- Ensure you're using test keys in development
- Check webhook endpoint is accessible
- Verify signature verification

**Image Upload Fails**
- Verify Cloudinary credentials
- Check file size limits
- Ensure proper field names in FormData

## Environment-Specific Configurations

### Development (.env.local)
```
MONGO_URI=mongodb://localhost:27017/hooked-on-cakes
FRONTEND_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
```

### Production
```
MONGO_URI=mongodb+srv://...
FRONTEND_URL=https://your-app.vercel.app
ADMIN_URL=https://admin-app.netlify.app
NODE_ENV=production
```

## CI/CD Pipeline (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Railway
        uses: railwayapp/railway-action@v1
        with:
          api-token: ${{ secrets.RAILWAY_TOKEN }}
  
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## Support

For issues:
1. Check application logs
2. Review error messages in browser console
3. Verify environment variables
4. Test API endpoints directly using Postman
5. Check MongoDB connection status

---

**Last Updated**: $(date +%Y-%m-%d)
**Version**: 1.0.0
