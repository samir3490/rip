# RIP Deployment Guide

## 1. Firebase Console

1. Open project **agrasen-technologies**
2. Add a new **Web App** named "RIP"
3. Copy config into Vercel env vars (`NEXT_PUBLIC_FIREBASE_*`)
4. Authentication → Sign-in method → Enable **Email/Password** and **Google**
5. Authentication → Settings → Authorized domains → add your Vercel domain

## 2. Service account

1. Project settings → Service accounts → Generate new private key
2. On Vercel set either:
   - `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, `FIREBASE_ADMIN_PRIVATE_KEY`
   - or `FIREBASE_SERVICE_ACCOUNT_JSON` (minified one-line JSON)

## 3. Firestore rules

From repo root:

```bash
cd firebase-agrasen
firebase use agrasen-technologies
firebase deploy --only firestore:rules
```

Rules include the `ripAccounts` and `ripUsers` namespaces.

## 4. Vercel

1. Import the `rip` folder as a new Vercel project
2. Set all env vars from `.env.example`
3. Deploy

## 5. Local development

```bash
cd rip
cp .env.example .env.local
# fill in values
npm run dev
```

## Upcoming phases

| Phase | Env vars |
|-------|----------|
| Reminders | `CRON_SECRET`, `RESEND_API_KEY` or `SMTP_*` |
| AI gifts | `OPENAI_API_KEY` |
| Maps | `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN` |
| News | `NEWS_API_KEY` |
| Billing | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` |
