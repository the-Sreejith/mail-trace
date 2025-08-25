# 🚀 Deployment Guide - Mail Tracer

This guide will help you deploy the Mail Tracer application to Vercel (frontend) and Render (backend).

## 📋 Prerequisites

- GitHub account with your mail-tracer repository
- Vercel account (free tier available)
- Render account (free tier available)

## 🔧 Backend Deployment (Render)

### Step 1: Prepare Backend
1. Ensure your backend code is committed to GitHub
2. The `render.yaml` file is already configured for deployment

### Step 2: Deploy to Render
1. **Sign up/Login to Render**: [render.com](https://render.com)
2. **Connect GitHub**: Link your GitHub account
3. **New Web Service**: Click "New +" → "Web Service"
4. **Connect Repository**: Select your `mail-tracer` repository
5. **Configure Service**:
   - **Name**: `mail-tracer-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
6. **Environment Variables**:
   - `NODE_ENV`: `production`
   - `PORT`: `10000`
7. **Click "Create Web Service"**

### Step 3: Get Backend URL
- Render will provide a URL like: `https://mail-tracer-backend.onrender.com`
- Save this URL for frontend configuration

## 🌐 Frontend Deployment (Vercel)

### Step 1: Prepare Frontend
1. Ensure your frontend code is committed to GitHub
2. The `vercel.json` file is already configured

### Step 2: Deploy to Vercel
1. **Sign up/Login to Vercel**: [vercel.com](https://vercel.com)
2. **Import Project**: Click "New Project"
3. **Import Git Repository**: Select your `mail-tracer` repository
4. **Configure Project**:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
5. **Environment Variables**:
   - `NEXT_PUBLIC_API_URL`: Your Render backend URL
6. **Click "Deploy"**

### Step 3: Get Frontend URL
- Vercel will provide a URL like: `https://mail-tracer.vercel.app`
- This is your live application!

## 🔄 Update Frontend API URL

After backend deployment, update your frontend environment:

1. **In Vercel Dashboard**:
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Update `NEXT_PUBLIC_API_URL` with your Render backend URL

2. **Redeploy Frontend**:
   - Vercel will automatically redeploy with the new environment variable

## 🌍 Production URLs

- **Frontend**: `https://your-project.vercel.app`
- **Backend**: `https://your-backend-name.onrender.com`
- **API Endpoint**: `https://your-backend-name.onrender.com/api/email/analyze`

## 🔍 Testing Production Deployment

1. **Test Backend API**:
```bash
curl -X POST https://your-backend-name.onrender.com/api/email/analyze \
  -H "Content-Type: application/json" \
  -d '{"rawHeaders": "your-test-headers"}'
```

2. **Test Frontend**:
   - Visit your Vercel URL
   - Paste test email headers
   - Verify ESP detection works

## 🚨 Troubleshooting

### Backend Issues
- **Build Failures**: Check `npm run build` works locally
- **Start Failures**: Verify `npm run start:prod` works locally
- **Port Issues**: Render uses port 10000 by default

### Frontend Issues
- **API Connection**: Verify `NEXT_PUBLIC_API_URL` is correct
- **Build Failures**: Check `npm run build` works locally
- **Environment Variables**: Ensure they're set in Vercel dashboard

### CORS Issues
- Backend already has CORS configured for production
- If issues persist, check Render's CORS settings

## 📊 Monitoring

### Render Backend
- **Logs**: Available in Render dashboard
- **Health Checks**: Automatic health monitoring
- **Uptime**: 99.9% uptime on paid plans

### Vercel Frontend
- **Analytics**: Built-in performance monitoring
- **Logs**: Function logs and error tracking
- **Deployments**: Automatic deployments on git push

## 🔄 Continuous Deployment

Both services support automatic deployments:

1. **Push to main branch** → Automatic deployment
2. **Preview deployments** for pull requests
3. **Rollback** to previous versions if needed

## 💰 Cost Estimation

- **Render Backend**: Free tier (sleeps after 15 min inactivity)
- **Vercel Frontend**: Free tier (100GB bandwidth/month)
- **Total**: $0/month for basic usage

## 🎯 Next Steps

1. Deploy backend to Render
2. Deploy frontend to Vercel
3. Update environment variables
4. Test production deployment
5. Share your live application!

---

**Need Help?** Check the [Render Documentation](https://render.com/docs) and [Vercel Documentation](https://vercel.com/docs) for detailed guides.
