# Deployment Guide

## Deploy to Vercel

### Prerequisites

- A GitHub account
- A Vercel account (free tier available)
- Google Gemini API key

### Steps

#### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

#### 2. Deploy to Vercel

**Option A: Vercel Dashboard**

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository
5. Configure:
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
6. Add Environment Variable:
   - Key: `GEMINI_API_KEY`
   - Value: Your Gemini API key
   - Select all environments (Production, Preview, Development)
7. Click "Deploy"

**Option B: Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? lexsy-document-filler
# - Directory? ./
# - Override settings? No

# Add environment variable
vercel env add GEMINI_API_KEY
# Enter your API key when prompted
# Select all environments

# Deploy to production
vercel --prod
```

#### 3. Verify Deployment

1. Visit your deployment URL (provided by Vercel)
2. Test document upload
3. Test AI chat functionality
4. Test document download

### Environment Variables

The following environment variable is required:

- `GEMINI_API_KEY`: Your Google Gemini API key

**How to add in Vercel:**

1. Go to your project dashboard
2. Navigate to Settings → Environment Variables
3. Click "Add New"
4. Enter:
   - Name: `GEMINI_API_KEY`
   - Value: Your API key
   - Environment: Select all (Production, Preview, Development)
5. Save and redeploy

### Post-Deployment Checklist

- [ ] Environment variable added
- [ ] Application loads correctly
- [ ] Document upload works
- [ ] AI chat responds
- [ ] Document download works
- [ ] Test with sample document

### Troubleshooting

**Issue: API key not working**
- Verify the environment variable is set in Vercel
- Check that the variable name is exactly `GEMINI_API_KEY`
- Redeploy after adding the variable

**Issue: Build fails**
- Check build logs in Vercel dashboard
- Verify all dependencies are in `package.json`
- Ensure Node.js version is 18+ (default in Vercel)

**Issue: API routes timeout**
- Check function timeout settings in `vercel.json`
- Maximum is 60 seconds for Pro plan, 10 seconds for free

### Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your domain
3. Follow DNS configuration instructions

## Alternative Deployment Options

### Netlify

1. Connect GitHub repository
2. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
3. Add environment variable: `GEMINI_API_KEY`
4. Deploy

### Docker (Self-hosted)

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t lexsy-document-filler .
docker run -p 3000:3000 -e GEMINI_API_KEY=your_key lexsy-document-filler
```

---

**Recommended:** Vercel is the easiest option and provides automatic deployments from GitHub.

