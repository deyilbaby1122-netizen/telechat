# TeleChat Production Deployment Guide

## 1. Database (MongoDB Atlas)
1. Create a free M0 or dedicated cluster at [cloud.mongodb.com](https://cloud.mongodb.com).
2. Create a database user and allow network access from your backend host.
3. Copy the connection string: `mongodb+srv://USER:PASS@cluster.mongodb.net/telechat`.

## 2. Backend API (Render / Railway / Fly.io)
Deploy `telechat/backend`:
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment Variables**:
  - `PORT=4000`
  - `MONGODB_URI=YOUR_MONGODB_URI`
  - `JWT_SECRET=YOUR_LONG_RANDOM_SECRET`
  - `OPENAI_API_KEY=YOUR_OPENAI_API_KEY`
  - `CLIENT_ORIGIN=https://YOUR_DOMAIN`

Verify health at `https://api.YOUR_DOMAIN/api/health`.

## 3. Next.js SEO Website (Vercel)
Deploy `telechat/website`:
1. Push repository to GitHub and import `telechat/website` in [vercel.com](https://vercel.com).
2. Set Environment Variables in Vercel:
   - `NEXT_PUBLIC_SITE_URL=https://YOUR_DOMAIN`
   - `NEXT_PUBLIC_API_URL=https://api.YOUR_DOMAIN`
   - `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`
   - `NEXT_PUBLIC_GSC_VERIFICATION=YOUR_TOKEN`
3. Attach your custom domain and confirm automatic SSL/HTTPS.
4. Verify `/sitemap.xml` and `/robots.txt` return HTTP 200.

## 4. Mobile App Updates (Expo EAS)
Update `EXPO_PUBLIC_API_URL=https://api.YOUR_DOMAIN` in `telechat/mobile-app/eas.json` before running production builds:
```bash
eas build --platform all --profile production
```
