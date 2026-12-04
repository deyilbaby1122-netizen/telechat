# TeleChat — Complete Production AI Platform

TeleChat is an all-in-one AI assistant platform across **Web (Next.js 14+)**, **API Backend (Node.js + Express + MongoDB + OpenAI)**, and **Native Mobile Apps (React Native / Expo for iOS & Android)** with full **SEO** and **App Store Optimization (ASO)** built in.

## Project Structure

```
telechat/
├── website/          # Next.js 14+ App Router website with per-page SEO, sitemap & JSON-LD
├── backend/          # Express + MongoDB + JWT Auth + OpenAI streaming API
├── mobile-app/       # React Native / Expo app (Splash, Onboarding, Auth, Chat, Sidebar, Settings)
└── docs/
    ├── SEO-ASO-GUIDE.md
    ├── PLAYSTORE-SETUP.md
    ├── APPSTORE-SETUP.md
    └── DEPLOYMENT.md
```

## Quick Start

### 1. Backend API
```bash
cd telechat/backend
cp .env.example .env   # Set MONGODB_URI, JWT_SECRET, OPENAI_API_KEY
npm install
npm run dev            # Runs on http://localhost:4000
```

### 2. Next.js SEO Website
```bash
cd telechat/website
cp .env.example .env.local   # Set NEXT_PUBLIC_API_URL & NEXT_PUBLIC_SITE_URL
npm install
npm run dev                  # Runs on http://localhost:3000
```

### 3. React Native / Expo Mobile App (iOS + Android)
```bash
cd telechat/mobile-app
npm install
npx expo start
```

## Documentation
- [Complete SEO & ASO Guide](./docs/SEO-ASO-GUIDE.md)
- [Google Play Store Publishing Guide](./docs/PLAYSTORE-SETUP.md)
- [Apple App Store Publishing Guide](./docs/APPSTORE-SETUP.md)
- [Production Deployment Guide](./docs/DEPLOYMENT.md)
