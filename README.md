# Gamebook Full Build - Next.js + Firebase + Vercel

A deployable Phase 1 Gamebook app with:

- Next.js 15
- Firebase Auth
- Firestore user profiles
- Firebase Storage ready
- Register/Login
- Dashboard
- Game showcase
- Clips page
- Verification request page
- Settings page
- Demo profile page
- Black/red premium street gaming theme
- Animated particles

## 1. Install locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## 2. Firebase setup

Create a Firebase project, then enable:

- Authentication -> Email/Password
- Firestore Database
- Storage

Copy your Firebase web app config.

## 3. Environment variables

Create `.env.local` locally, or add these in Vercel Project Settings -> Environment Variables:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## 4. Deploy to Vercel

- Upload this folder to GitHub.
- Import the repo in Vercel.
- Framework preset: Next.js.
- Add the environment variables.
- Deploy.

## 5. Firestore collections created by app

- `users`
- `verificationRequests`

## Notes

This is a working Phase 1 build. Game API linking for Riot, Steam, Epic, etc. requires each provider's official API keys and OAuth setup.
