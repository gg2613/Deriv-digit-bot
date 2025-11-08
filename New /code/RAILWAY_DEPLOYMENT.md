# Deploy Deriv Trading Bot Backend to Railway

## Step 1: Prepare Backend Service

The backend service is in the `/backend` directory and handles all real Deriv API connections via WebSocket.

## Step 2: Create Railway Project

1. Go to [railway.app](https://railway.app)
2. Click "Create New Project"
3. Select "Deploy from GitHub"
4. Connect your GitHub account and select your repository

## Step 3: Configure Railway

1. In Railway Dashboard, click "Add Service" → "GitHub Repo"
2. Select your repository
3. Configure environment variables:
   - Set `PORT` to `3001`
   - Set `NODE_ENV` to `production`

## Step 4: Deploy

1. Railway automatically deploys when you push to GitHub
2. Once deployed, you'll get a public URL like `https://your-service.up.railway.app`
3. Copy this URL for the frontend configuration

## Step 5: Connect Frontend to Backend

In your frontend code, update the API base URL to point to your Railway backend:
- Set `NEXT_PUBLIC_BACKEND_URL=https://your-service.up.railway.app`

## Step 6: Test Connection

1. Login with your Deriv API token
2. Check that balance displays correctly
3. Execute a test trade to verify real Deriv integration

## Troubleshooting

- **Connection refused**: Make sure Railway deployment is complete and public
- **Unauthorized errors**: Verify API token is valid and matches Deriv requirements
- **Balance not showing**: Check Railway logs for WebSocket connection issues

## Security Notes

- Never commit `.env` files with real API tokens
- Use Railway's built-in environment variable management
- API tokens are only used for the session and not stored permanently
