# Quick Start: Deploy Your Real Trading Bot in 15 Minutes

## Pre-Deployment Checklist

- [ ] You have a GitHub account
- [ ] Your bot code is pushed to GitHub
- [ ] You have a Deriv account with real funds
- [ ] You have generated an API token at https://deriv.com/account/api-token

## Deployment Steps

### Step 1: Deploy Backend (5 minutes)

1. Go to https://railway.app
2. Click "Create New Project" → "Deploy from GitHub"
3. Select your repository
4. Click "Deploy Now"
5. Wait for green checkmark
6. Copy your Railway service URL (appears in the dashboard)
   - Example: `https://deriv-bot-backend-prod.up.railway.app`

**Save this URL - you'll need it next!**

### Step 2: Deploy Frontend (5 minutes)

1. Go to https://vercel.com
2. Click "New Project" → "Import Git Repository"
3. Select your repository
4. In "Environment Variables", add:
   - Key: `NEXT_PUBLIC_BACKEND_URL`
   - Value: `https://your-railway-service-url.up.railway.app` (from Step 1)
5. Click "Deploy"
6. Wait for deployment to complete
7. Copy your Vercel URL
   - Example: `https://digit-match-bot.vercel.app`

### Step 3: Test Real Trading (5 minutes)

1. Open your Vercel URL in browser
2. Login with your Deriv API token
3. Verify your real account balance displays
4. Place a test trade ($1)
5. Check your Deriv account to confirm the trade executed

## Deployment Complete!

Your bot is now:
- **Backend**: Running on Railway with real Deriv API WebSocket connection
- **Frontend**: Running on Vercel and connected to your backend
- **Trading**: Executing real trades on your Deriv account

## Monitoring

**Check Railway Logs:**
- Railway Dashboard → Your Service → Logs
- Look for connection confirmations and trade executions

**Check Vercel Logs:**
- Vercel Dashboard → Your Project → Deployments → View Logs
- Look for successful API calls to Railway backend

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "Cannot connect to backend" | Verify Railway service is deployed (green checkmark) |
| "Invalid API token" | Generate new token at deriv.com/account/api-token |
| "Balance not showing" | Wait 10 seconds for auto-sync, check Railway logs |
| "Trade not executing" | Verify Deriv account has sufficient balance |

## Next Steps

1. Monitor your first few trades
2. Adjust bot settings as needed
3. Set up alerts for wins/losses
4. Consider deploying multiple instances for different strategies

## Support Resources

- Railway Docs: https://docs.railway.app
- Vercel Docs: https://vercel.com/docs
- Deriv API Docs: https://api.deriv.com
- Your Railway Logs: Dashboard → Service → Logs
- Your Vercel Logs: Dashboard → Project → Deployments
\`\`\`
