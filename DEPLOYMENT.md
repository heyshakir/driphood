# Deploying DRIPHOOD to Vercel

Follow these steps to deploy your modern streetwear store to Vercel.

## Step 1: Push to GitHub
If you haven't already, initialize a git repository and push your code to GitHub.
```bash
git init
git add .
git commit -m "Initialize DRIPHOOD project"
git remote add origin <your-repo-url>
git push -u origin main
```

## Step 2: Import to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in.
2. Click **Add New** > **Project**.
3. Import your GitHub repository.

## Step 3: Project Configuration
Vercel should automatically detect **Next.js**. Ensure the following settings are correct:
- **Framework Preset**: Next.js
- **Root Directory**: `./` (or the folder where `package.json` is located)
- **Build Command**: `npm run build`
- **Output Directory**: `.next`

## Step 4: Deploy
Click **Deploy**. Your site will be live in a few minutes!

### Troubleshooting
If you encounter build errors related to "multiple lockfiles":
- In the Vercel Dashboard, go to **Settings** > **General**.
- Set the **Root Directory** specifically to the project folder if it's currently at the home directory level.
- Ensure only one `package-lock.json` exists in your project root.
