# Apple App Store Publishing Guide (iOS)

Follow these exact steps to publish **TeleChat** on the Apple App Store.

## Step 1 — Apple Developer Program
1. Enroll at [developer.apple.com/programs](https://developer.apple.com/programs/) ($99/year).
2. Confirm your App Store Connect access at [appstoreconnect.apple.com](https://appstoreconnect.apple.com).

## Step 2 — Register App Record in App Store Connect
1. Open **My Apps > + > New App**.
2. Set:
   - **Platform**: `iOS`
   - **Name**: `TeleChat — AI Assistant`
   - **Primary Language**: `English (U.S.)`
   - **Bundle ID**: `com.telechat.app` (matches `app.config.js` `ios.bundleIdentifier`)
   - **SKU**: `telechat-ios-001`

## Step 3 — Prepare iOS Metadata & Screenshots
In **App Information** & **1.0 Prepare for Submission**:
- **Name**: `TeleChat — AI Assistant`
- **Subtitle**: `Chat, Build & Create with AI`
- **Keywords**: `ai,chat,assistant,chatbot,website builder,code generator,smart ai,personal assistant`
- **Primary Category**: `Productivity`
- **Description**: Copy the full description from `docs/SEO-ASO-GUIDE.md`.
- **Support URL**: `https://YOUR_DOMAIN/contact`
- **Privacy Policy URL**: `https://YOUR_DOMAIN/privacy`
- **Screenshots**:
  - iPhone 6.7" Display (`1290 × 2796 px`): 5–8 PNG/JPEG screenshots
  - iPhone 6.5" Display (`1242 × 2688 px`): 5–8 PNG/JPEG screenshots
- **App Icon**: `1024 × 1024 px` PNG (no transparent pixels, handled by `telechat/mobile-app/assets/icon.png`).

## Step 4 — Build & Upload via Expo EAS
From `telechat/mobile-app`:
```bash
eas build --platform ios --profile production
eas submit --platform ios --latest
```
Expo EAS handles signing certificates, provisioning profiles, and uploads the `.ipa` directly to TestFlight / App Store Connect.

## Step 5 — App Review Notes & Submission
1. Select the uploaded build under **Build** on your version page.
2. Provide a demo reviewer email/password under **App Review Information** so Apple reviewers can sign in immediately.
3. Click **Add for Review** → **Submit to App Review**.
4. Standard review time: **24–48 hours**.
