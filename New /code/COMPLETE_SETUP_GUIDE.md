# Complete Setup Guide: Real Deriv Trading Bot with Railway Backend

## Overview

This guide sets up a production bot with:
1. **Frontend** - Deployed on Vercel
2. **Backend** - Deployed on Railway with real Deriv API WebSocket connection
3. **Real Trading** - All trades execute on your actual Deriv account

## Part 1: Deploy Backend to Railway

### Prerequisites
- GitHub account with your bot repository pushed
- Railway account (free at railway.app)

### Steps

1. **Go to Railway Dashboard**
   - Visit https://railway.app
   - Click "New Project"
   - Select "Deploy from GitHub"

2. **Connect Repository**
   - Select your digit match bot repository
   - Authorize Railway to access your GitHub

3. **Configure Service**
   - In the Railway dashboard, your service appears
   - Go to "Settings"
   - Under "Environment", add these variables:
     - `NODE_ENV=production`
     - `PORT=3001`

4. **Get Backend URL**
   - Once deployed, copy the URL (looks like: `https://service-name.up.railway.app`)
   - Save this for the next step

5. **Check Deployment**
   - Go to "Deployments" tab
   - Wait for green checkmark (deployed successfully)

## Part 2: Deploy Frontend to Vercel

### Steps

1. **Go to Vercel Dashboard**
   - Visit https://vercel.com
   - Click "Import Project"
   - Select your GitHub repository

2. **Configure Environment**
   - In "Environment Variables", add:
     - `NEXT_PUBLIC_BACKEND_URL=https://your-railway-service-url.up.railway.app`
   - Replace with your actual Railway URL from Part 1

3. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete (usually 2-3 minutes)

4. **Get Frontend URL**
   - Once deployed, you'll get a URL like: `https://your-app.vercel.app`

## Part 3: Test Real Trading

### Test Connection

1. **Open your deployed app**
   - Go to https://your-app.vercel.app

2. **Login with Real Account**
   - Get your API token from https://deriv.com/account/api-token
   - Paste it into the login form
   - Click "Login with Real Account"

3. **Verify Balance**
   - Your real Deriv account balance should display
   - Balance updates every 10 seconds

4. **Execute Test Trade**
   - Place a small trade (e.g., $1)
   - Check your Deriv account to confirm the trade executed

## Troubleshooting

### "Failed to connect to backend"
- Verify Railway backend is deployed and running
- Check NEXT_PUBLIC_BACKEND_URL environment variable is correct
- Ensure Railway URL is accessible (not in private mode)

### "Invalid API token"
- Generate new token at https://deriv.com/account/api-token
- Token must be from Real Account (not demo)
- Ensure token has permissions for trading

### "Failed to fetch balance"
- Check Railway backend logs for WebSocket errors
- Verify API token is still valid
- Try refreshing the page

### No trades executing
- Check Railway backend logs for trade errors
- Verify your Deriv account has sufficient balance
- Confirm API token has trading permissions

## Security Notes

- API tokens are never stored in localStorage
- Tokens are sent directly to your backend via HTTPS
- Your backend communicates with Deriv via secure WebSocket
- Never commit real API tokens to GitHub

## Next Steps

- Monitor trades in your Deriv account
- Adjust bot settings as needed
- Set up alerts/notifications for trade outcomes
- Consider using different API tokens for different strategies

## Support

If you encounter issues:
1. Check Railway logs: Railway Dashboard → Your Service → Logs
2. Check Vercel logs: Vercel Dashboard → Your Project → Deployments → Logs
3. Verify API token is valid at deriv.com
