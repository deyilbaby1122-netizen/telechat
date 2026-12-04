# Deploy TeleChat All-in-One on Vercel

This repository is pre-configured for **one-project, all-in-one deployment on Vercel**:
- **Frontend**: Built with `npm run build` (`vite build` → `dist/`)
- **Backend API & Streaming AI**: Served from `/api/index.ts` (Express + `@google/genai` streaming)
- **SEO Endpoints**: `/sitemap.xml` and `/robots.txt` served dynamically for your custom Vercel domain
- **Launch Kit ZIP**: Included via `vercel.json` (`includeFiles: "telechat/**"`)

## Option 1 — Deploy via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

When prompted or inside the **Vercel Dashboard > Project Settings > Environment Variables**, add:
- `GEMINI_API_KEY` — Your Gemini API key
- `JWT_SECRET` — A random 32+ character string for signed user sessions
- `APP_URL` — Your production domain (e.g. `https://telechat.app`)

## Option 2 — Deploy via GitHub
1. Push this entire workspace to a GitHub repository.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository (keep Root Directory as `./`).
3. Vercel automatically detects `vercel.json` and `vite.config.ts`.
4. Add `GEMINI_API_KEY` and `JWT_SECRET` in **Environment Variables**.
5. Click **Deploy**.

## Verify After Deployment
- `https://YOUR-PROJECT.vercel.app/` — ChatGPT-style TeleChat AI workspace
- `https://YOUR-PROJECT.vercel.app/api/health` — Returns `{"status":"ok","service":"telechat-api"}`
- `https://YOUR-PROJECT.vercel.app/sitemap.xml` — Dynamic XML sitemap
- `https://YOUR-PROJECT.vercel.app/robots.txt` — Dynamic crawler rules
- `https://YOUR-PROJECT.vercel.app/launch-kit` — Mobile ASO copy & `.zip` bundle download
