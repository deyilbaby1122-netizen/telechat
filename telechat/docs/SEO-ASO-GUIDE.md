# TeleChat — Complete SEO & ASO Launch Guide

## 1. Target Keywords
Primary and secondary organic search keywords integrated across page titles, headings, body copy, and mobile store metadata:
- `telechat`
- `ai assistant`
- `ai chat`
- `chat with ai`
- `ai website builder`
- `ai code generator`
- `create website with ai`
- `ai app builder`
- `intelligent chatbot`
- `free ai assistant`

---

## 2. Website SEO Checklist

- [ ] Each page has a unique `<title>` (50–60 chars)
- [ ] Each page has a unique `<meta name="description">` (150–160 chars)
- [ ] Single `<h1>` tag on every page
- [ ] Logical `<h2>`–`<h6>` heading hierarchy in content
- [ ] Descriptive `alt` text on ALL images
- [ ] XML sitemap (`https://YOUR_DOMAIN/sitemap.xml`) submitted to Google Search Console
- [ ] `robots.txt` created and verified at `https://YOUR_DOMAIN/robots.txt`
- [ ] Canonical URLs configured on every route
- [ ] Schema.org JSON-LD markup (`Organization`, `SoftwareApplication`, `FAQPage`, `BlogPosting`)
- [ ] Mobile-friendly responsive layout passes Google Mobile-Friendly Test
- [ ] Page load time under 3 seconds (Next.js App Router + optimized images + lazy loading)
- [ ] HTTPS enabled on production domain
- [ ] Clean permalinks (`/features`, `/pricing`, `/blog/slug` — never `?id=123`)
- [ ] Internal links connecting Home, Features, Pricing, Blog, and Contact
- [ ] Blog updated regularly with fresh technical and productivity articles

---

## 3. Google Analytics 4 (GA4) Setup

1. Create a property at [analytics.google.com](https://analytics.google.com) and copy your Measurement ID (`G-XXXXXXXXXX`).
2. Set `NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"` in `telechat/website/.env.local` (and Vercel Environment Variables).
3. In Next.js `app/layout.tsx`, the GA4 `<Script>` tag loads automatically when `NEXT_PUBLIC_GA_ID` is defined:
```tsx
<Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
<Script id="ga4-init" strategy="afterInteractive">{`
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${gaId}');
`}</Script>
```
4. Verify live page views in **Reports > Realtime** within 60 seconds of deploying.

---

## 4. Google Search Console Verification

1. Open [search.google.com/search-console](https://search.google.com/search-console) and add a **URL prefix** property (`https://YOUR_DOMAIN`).
2. Choose **HTML tag** verification and copy the `content` token.
3. Add `NEXT_PUBLIC_GSC_VERIFICATION="YOUR_TOKEN"` to `.env.local` (configured in `app/layout.tsx` metadata `verification.google`).
4. Click **Verify**.
5. Navigate to **Indexing > Sitemaps** and submit `sitemap.xml`.

---

## 5. App Store Optimization (ASO) Listings

### Google Play Store (Android)
- **Title:** `TeleChat — AI Assistant & Chat`
- **Short Description:** `Your intelligent AI assistant. Chat, write code, build websites, and create content instantly.`
- **Full Description:**
```text
TeleChat — Your all-in-one AI assistant! ✨

Chat with advanced AI, write code instantly, build complete websites, analyze documents, and generate content — all in one powerful app.

🔥 FEATURES
• 💬 AI Chat — Smart conversations on any topic
• 💻 Code Assistant — Write, debug, and explain code
• 🌐 Website Builder — Build complete websites instantly
• 📄 File Analysis — Read PDFs, docs, spreadsheets
• 🎨 Content Creation — Emails, essays, social posts
• 🔍 Web Search — Up-to-date information
• 🌙 Dark Mode — Easy on the eyes

Download TeleChat — Your intelligent assistant, always with you.
```
- **Keywords / Tags:** `ai,chat,assistant,chatbot,website builder,code generator,ai assistant,smart ai,personal assistant`
- **Category:** `Productivity` / `Tools`
- **Visual Assets:** 512×512 PNG icon, 1024×500 feature graphic, 5–8 phone screenshots.

### Apple App Store (iOS)
- **Name:** `TeleChat — AI Assistant`
- **Subtitle:** `Chat, Build & Create with AI`
- **Keywords:** `ai,chat,assistant,chatbot,website builder,code generator,smart ai,personal assistant`
- **Category:** `Productivity`
- **Description:** Same full description as Google Play Store above.
- **Visual Assets:** 1024×1024 PNG icon (no alpha transparency), 5–8 screenshots (6.7" `1290×2796` and 6.5" `1242×2688`).

---

## 6. App Publishing Checklists

### Google Play Checklist
- [ ] Create Google Play Developer account ($25 one-time)
- [ ] Prepare App Icon (`512x512`), Feature Graphic (`1024x500`), and 5–8 screenshots
- [ ] Fill Title, Short Description, Full Description, Tags, and Category
- [ ] Set Privacy Policy URL (`https://YOUR_DOMAIN/privacy`)
- [ ] Complete Data Safety & Content Rating questionnaires
- [ ] Build signed `.aab` via `eas build -p android --profile production`
- [ ] Upload `.aab` to Production track and submit for review (1–3 days)

### Apple App Store Checklist
- [ ] Enroll in Apple Developer Program ($99/year)
- [ ] Prepare App Icon (`1024x1024`) and iPhone screenshots
- [ ] Create app record in App Store Connect with Bundle ID `com.telechat.app`
- [ ] Fill Name, Subtitle, Keywords, Description, Support URL, and Privacy Policy URL
- [ ] Build & submit via `eas build -p ios --profile production` + `eas submit -p ios`
- [ ] Submit for App Review (typically 24–48 hours)
