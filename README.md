# Abdullah Rajput - AI Chatbot

A modern, responsive AI chatbot web application powered by Google Gemini AI. Built with Next.js 15, React, TypeScript, and Tailwind CSS in a monolithic architecture.

![Abdullah Rajput AI Chatbot](https://img.shields.io/badge/AI-Chatbot-blue?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square)
![Google Gemini](https://img.shields.io/badge/Google-Gemini-green?style=flat-square)

## ✨ Features

- **AI-Powered Conversations**: Integrated with Google Gemini 1.5 Flash for intelligent responses
- **Modern UI/UX**: Clean, minimalist design with ChatGPT-like interface
- **Theme Support**: Light and dark mode with persistent storage
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **PDF Export**: Download chat history as formatted PDF files
- **Fast Performance**: No animations, prioritizing speed and responsiveness
- **Monolithic Architecture**: Single codebase for frontend and backend
- **Type Safety**: Built with TypeScript for better development experience

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed on your machine
- Google AI Studio API key (free tier available)
- Git (for cloning and version control)

### 1. Clone & Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd abdullah-rajput-chatbot

# Install dependencies
npm install
```

### 2. Configure Environment

```bash
# Copy environment template
cp .env.example .env.local
```

Edit `.env.local` and add your Google Gemini API key:

```env
# Google Gemini API Configuration
GOOGLE_GEMINI_API_KEY=your_actual_api_key_here

# Application Configuration
NEXT_PUBLIC_APP_NAME=Abdullah Rajput
NEXT_PUBLIC_APP_DESCRIPTION=AI Chatbot powered by Google Gemini

# Environment
NODE_ENV=development
```

### 3. Get Google Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Create a new API key
4. Copy the API key to your `.env.local` file

### 4. Run the Application

```bash
# Start development server
npm run dev
```

Visit `http://localhost:3000` to see your chatbot in action!

## 📁 Project Structure

```
abdullah-rajput-chatbot/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/chat/          # Chat API endpoint
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── ChatInterface.tsx  # Main chat interface
│   │   ├── MessageBubble.tsx  # Individual message component
│   │   ├── InputBar.tsx       # Message input component
│   │   ├── ThemeToggle.tsx    # Theme switcher
│   │   └── ThemeProvider.tsx  # Theme context provider
│   ├── hooks/                 # Custom React hooks
│   │   └── useChat.ts         # Chat state management
│   ├── lib/                   # Utility libraries
│   │   └── gemini.ts          # Gemini AI integration
│   ├── types/                 # TypeScript type definitions
│   │   └── chat.ts            # Chat-related types
│   └── utils/                 # Utility functions
│       └── pdfExport.ts       # PDF export functionality
├── public/                    # Static assets
├── .env.example              # Environment template
├── .env.local                # Local environment (create this)
└── README.md                 # This file
```

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npm run type-check
```

### Key Components

- **ChatInterface**: Main chat component managing the overall layout
- **MessageBubble**: Individual message display with timestamps
- **InputBar**: Message input with auto-resize and keyboard shortcuts
- **ThemeToggle**: Light/dark mode switcher
- **useChat**: Custom hook managing chat state and API calls

### API Integration

The app uses Google Gemini 1.5 Flash model with the following configuration:

- **Temperature**: 0.7 (balanced creativity)
- **Top K**: 40 (diverse responses)
- **Top P**: 0.9 (high quality)
- **Max Output Tokens**: 2048

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `GOOGLE_GEMINI_API_KEY`
   - `NEXT_PUBLIC_APP_NAME`
   - `NEXT_PUBLIC_APP_DESCRIPTION`
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- **Netlify**: Use `npm run build` and deploy the `.next` folder
- **Railway**: Connect GitHub repository and set environment variables
- **Digital Ocean**: Use Docker or deploy directly
- **AWS/Azure/GCP**: Follow their Next.js deployment guides

### Docker Deployment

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

```bash
# Build and run
docker build -t abdullah-chatbot .
docker run -p 3000:3000 --env-file .env.local abdullah-chatbot
```

## 📱 Mobile Optimization

The app is fully optimized for mobile devices:

- **Touch-friendly**: 44px minimum touch targets
- **No zoom on input**: Prevents iOS zoom on form focus
- **Native-like**: Smooth scrolling and responsive design
- **PWA-ready**: Can be enhanced with PWA features

## 🎨 Customization

### Themes

The app supports light and dark themes using next-themes. Customize colors in:

- `src/app/globals.css`
- Tailwind classes in components
- `src/components/ThemeProvider.tsx`

### AI Personality

Modify the AI personality in `src/lib/gemini.ts`:

```typescript
export const SYSTEM_INSTRUCTION = `You are Abdullah Rajput, a helpful AI assistant...`;
```

### UI Components

All components are built with Tailwind CSS and can be easily customized:

- **Colors**: Update Tailwind color classes
- **Layout**: Modify component structures
- **Styling**: Adjust Tailwind utilities

## 🔧 Troubleshooting

### Common Issues

**API Key Not Working**
- Ensure the API key is correctly set in `.env.local`
- Check Google AI Studio for API key validity
- Restart the development server after changing environment variables

**Build Errors**
- Run `npm run type-check` to identify TypeScript issues
- Ensure all dependencies are installed with `npm install`
- Check for any missing environment variables

**Mobile Issues**
- Clear browser cache
- Test on different devices/browsers
- Check responsive design with browser dev tools

### Environment Variables

Required environment variables:

```env
GOOGLE_GEMINI_API_KEY=your_api_key_here
NEXT_PUBLIC_APP_NAME=Abdullah Rajput
NEXT_PUBLIC_APP_DESCRIPTION=AI Chatbot powered by Google Gemini
NODE_ENV=development
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📞 Support

If you encounter any issues or have questions:

1. Check the [troubleshooting section](#-troubleshooting)
2. Open an issue on GitHub
3. Review the documentation

---

Built with ❤️ using Next.js, Google Gemini AI, and modern web technologies.
