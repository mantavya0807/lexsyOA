# Quick Setup Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key

### 3. Create `.env.local`

Create a file named `.env.local` in the root directory:

```env
GEMINI_API_KEY=your_api_key_here
```

### 4. Run Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit [http://localhost:3000](http://localhost:3000)

## ✅ Verify Setup

1. **Upload Test Document**: Upload a `.docx` file with placeholders like `[CompanyName]`
2. **Check Placeholder Detection**: The app should identify all placeholders
3. **Test AI Chat**: Send a message and verify AI responds
4. **Download Document**: Fill all placeholders and download the completed document

## 🐛 Troubleshooting

### Issue: "Gemini API key not configured"

**Solution**: Make sure `.env.local` exists and contains `GEMINI_API_KEY=your_key`

### Issue: Build fails

**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Document upload fails

**Solution**: 
- Ensure file is `.docx` format
- Check file size (should be under 10MB)
- Verify file is not corrupted

### Issue: AI chat doesn't work

**Solution**:
- Verify API key is correct
- Check browser console for errors
- Verify network connection
- Check Vercel logs if deployed

## 📦 Production Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

---

**Ready to deploy?** Follow the deployment guide or push to GitHub and connect to Vercel!

