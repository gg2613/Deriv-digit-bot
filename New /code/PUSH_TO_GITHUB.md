# Push Your Bot to GitHub

Follow these exact steps to push your code to GitHub:

## Step 1: Create a GitHub Repository

1. Go to github.com and login
2. Click the "+" icon in the top right → "New repository"
3. Name it: `deriv-digit-bot`
4. Click "Create repository" (don't add README or .gitignore)
5. Copy the repository URL (it will look like: `https://github.com/YOUR_USERNAME/deriv-digit-bot.git`)

## Step 2: Open Terminal/Command Prompt

Open the terminal/command prompt in your project folder (where you see package.json)

## Step 3: Run These Commands (Copy-Paste One at a Time)

\`\`\`bash
git init
git add .
git commit -m "Initial commit: Deriv digit bot with real API integration"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/deriv-digit-bot.git
git push -u origin main
\`\`\`

**Replace `YOUR_USERNAME` with your actual GitHub username**

## Step 4: Verify on GitHub

Go to github.com → your repository and refresh. You should see all your code files uploaded.

## Step 5: Deploy to Railway

Once your code is on GitHub:
1. Go to railway.app
2. Click "New Project" 
3. Select "Deploy from GitHub"
4. Select your `deriv-digit-bot` repository
5. Railway will deploy automatically and give you a URL

## Step 6: Add to Vercel

1. Go to vercel.com
2. Click "New Project"
3. Select your `deriv-digit-bot` GitHub repository
4. In environment variables, add: `NEXT_PUBLIC_BACKEND_URL` = (Railway URL from Step 5)
5. Deploy

Done! Your bot will be live.
