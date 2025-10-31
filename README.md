# Lexsy Document Filler

A modern, AI-powered web application for filling placeholders in legal documents. Built with Next.js, TypeScript, and Google Gemini AI.

## 🚀 Features

- **Document Upload**: Upload `.docx` files with drag-and-drop support
- **Placeholder Detection**: Automatically identifies placeholders in the format `[PlaceholderName]`
- **AI-Powered Chat**: Conversational interface powered by Google Gemini AI to fill placeholders
- **Real-time Preview**: See your document being filled in real-time with visual highlighting
- **Document Download**: Download the completed document as a `.docx` file
- **Modern UI**: Beautiful dark theme with glassmorphism and liquid glass effects

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini Pro API
- **Document Processing**: Mammoth.js (for reading DOCX), docx.js (for generating DOCX)
- **Animations**: Framer Motion
- **UI Components**: Lucide React Icons

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Google Gemini API key (free tier available at [Google AI Studio](https://makersuite.google.com/app/apikey))

## 🔧 Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Lexis
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

To get your free Gemini API key:
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it into `.env.local`

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Deployment to Vercel

### Option 1: Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Add environment variable in Vercel Dashboard:
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add `GEMINI_API_KEY` with your API key value

### Option 2: Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variable `GEMINI_API_KEY`
6. Click "Deploy"

### Post-Deployment

After deployment, make sure to:
- Set the `GEMINI_API_KEY` environment variable in Vercel dashboard
- Test the application with a sample document

## 📝 Usage

1. **Upload Document**: Click or drag-and-drop a `.docx` file
2. **Review Placeholders**: The app will identify all placeholders in the format `[PlaceholderName]`
3. **Fill Placeholders**: Use the AI chat interface to fill each placeholder
4. **Preview**: Watch the document update in real-time as you fill placeholders
5. **Download**: Once all placeholders are filled, download the completed document

### Test Document

A sample test document is included for testing purposes:

```bash
npm run create-sample
```

This creates `sample-document.docx` in the root directory with 13 placeholders ready for testing.

### Document Format

Placeholders should be in the format `[PlaceholderName]` within your document. For example:

```
This agreement is between [CompanyName] and [InvestorName].
The investment amount is $[Amount].
```

## 🏗️ Project Structure

```
├── app/
│   ├── api/
│   │   ├── process-document/    # Document upload and parsing
│   │   ├── chat/                 # AI chat endpoint
│   │   └── generate-document/    # Document generation
│   ├── globals.css               # Global styles with glassmorphism
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── DocumentUpload.tsx        # File upload component
│   ├── DocumentProcessor.tsx     # Main processing UI
│   ├── DocumentPreview.tsx       # Document preview component
│   └── PlaceholderChat.tsx       # AI chat interface
├── vercel.json                   # Vercel configuration
└── package.json                  # Dependencies
```

## 🎨 Design Features

- **Dark Theme**: Modern dark color scheme with gradients
- **Glassmorphism**: Glass-like effects with backdrop blur
- **Liquid Glass Elements**: Smooth animations and transitions
- **Responsive Design**: Works on desktop and mobile devices
- **Accessibility**: Keyboard navigation and ARIA labels

## 🔒 Security Notes

- Never commit your `.env.local` file
- Keep your Gemini API key secure
- The API key is only used server-side and never exposed to the client

## 📄 License

This project is built for the Lexsy job application.

## 🤝 Support

For issues or questions, please contact the development team.

---

Built with ❤️ for Lexsy

