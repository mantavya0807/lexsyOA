# Environment Variables Setup

## Required Environment Variables

### GEMINI_API_KEY

Your Google Gemini API key is required for the AI chat functionality.

**How to get your API key:**

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key

**Local Development:**

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_actual_api_key_here
```

**Vercel Deployment:**

1. Go to your Vercel project dashboard
2. Navigate to Settings → Environment Variables
3. Add a new variable:
   - Name: `GEMINI_API_KEY`
   - Value: Your API key
   - Environment: Production, Preview, Development (select all)
4. Save and redeploy

**Important Notes:**

- The API key is free for reasonable usage
- Never commit `.env.local` to version control
- The key is only used server-side in API routes
- Each API request consumes your quota

