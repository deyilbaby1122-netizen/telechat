# Google Play Store Publishing Guide (Android)

Follow these exact steps to publish **TeleChat** on Google Play.

## Step 1 — Developer Account & Prerequisites
1. Register at [play.google.com/console](https://play.google.com/console) ($25 one-time fee) and complete identity verification.
2. Install EAS CLI globally:
   ```bash
   npm install -g eas-cli
   eas login
   ```

## Step 2 — Prepare Store Graphic Assets
Create and verify these files before uploading:
- **App Icon**: `512 × 512 px` PNG (max 1 MB)
- **Feature Graphic**: `1024 × 500 px` PNG or JPEG
- **Phone Screenshots**: 5–8 screenshots (`1080 × 1920 px` or `1242 × 2688 px`) showing:
  1. AI Chat conversation
  2. Website Builder output
  3. Code Assistant syntax highlighting
  4. File Analysis upload
  5. Sidebar history & Dark Mode

## Step 3 — Build Signed Android App Bundle (.aab)
From `telechat/mobile-app`:
```bash
eas build:configure
eas build --platform android --profile production
```
EAS automatically manages your Android keystore and outputs a Play-Store-ready `.aab` file.

## Step 4 — Configure Play Console Store Listing
1. Click **Create app** → Name: `TeleChat — AI Assistant & Chat` → Default language: `English (United States)` → Type: `App` → `Free`.
2. Open **Grow > Store presence > Main store listing**:
   - **App name**: `TeleChat — AI Assistant & Chat`
   - **Short description**: `Your intelligent AI assistant. Chat, write code, build websites, and create content instantly.`
   - **Full description**: Copy from `docs/SEO-ASO-GUIDE.md`.
   - **App category**: `Productivity` (add tag `Tools` / `Artificial Intelligence`).
3. Upload App Icon, Feature Graphic, and Screenshots.

## Step 5 — Policy, Data Safety & Release
1. Under **App content**, set your **Privacy Policy URL** (`https://YOUR_DOMAIN/privacy`).
2. Complete **App access** (provide a demo login if auth is required), **Ads** (`No, my app does not contain ads`), **Content rating**, and **Data safety** (declare email/account info encrypted in transit).
3. Go to **Release > Production > Create new release**, upload the `.aab` downloaded from EAS, add release notes, and click **Send for review**.
4. Standard review time: **1–3 business days**.
