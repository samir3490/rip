# RIP — Relationship Intelligence Platform

Personal CRM for individuals, families, business owners, and NGOs.

## Stack

- Next.js 16 + TypeScript + Tailwind 4
- Firebase Auth + Firestore (`agrasen-technologies`, dedicated RIP web app)
- Vercel deployment

## Setup

1. Copy `.env.example` to `.env.local` and fill in Firebase config from the **RIP** web app in Firebase Console
2. Enable **Email/Password** and **Google** auth providers
3. Deploy Firestore rules from `../firebase-agrasen/firestore.rules`
4. Run:

```bash
npm install
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Phase 1 features (current)

- Google + email authentication
- Workspace creation (Personal, Business, NGO modes enabled)
- Full contact CRUD with relationship types
- Contact search and filters
- Interaction logging
- Dashboard with stats
- Free plan contact limit (100)

## Project structure

```
src/
├── app/
│   ├── (app)/          # Authenticated pages
│   ├── api/accounts/   # REST API
│   └── login, signup, onboarding
├── components/
└── lib/
    ├── types/          # Firestore schema types
    ├── firebase/       # Client + Admin SDK
    └── gifts/          # Amazon.in search URL helper
```

See `docs/DEPLOYMENT.md` and `docs/SCHEMA.md` for more detail.
