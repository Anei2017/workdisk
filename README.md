# WorkDisk

A modern freelance dashboard web app for managing projects, clients, tasks, and invoices.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Firebase setup

1. **Authentication** — Enable Email/Password and Google in Firebase Console.
2. **Firestore** — Create a database (already done).
3. **Security rules** — Deploy `firestore.rules` from this project:

```bash
firebase deploy --only firestore:rules
```

Or paste the rules from `firestore.rules` into Firebase Console → Firestore → Rules.

## Firestore structure

```
users/{userId}/
  profile/settings          → { displayName, email }
  projects/{projectId}      → project fields
  clients/{clientId}        → client fields
  tasks/{taskId}            → task fields
  invoices/{invoiceId}      → invoice fields
  activities/{activityId}    → activity fields (latest 20)
```

Each user can only read/write their own data (`request.auth.uid == userId`).

## Tech stack

- React + TypeScript + Vite
- Tailwind CSS v4
- Firebase Authentication + Firestore
- React Router
- Recharts
- Lucide icons
