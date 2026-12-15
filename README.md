# ClientFlow

A multi-tenant workspace for freelancers and small agencies to manage clients, projects and invoices.

**Live demo:** https://client-flow-beryl.vercel.app
Click **"Try the demo"** on the login page to explore with sample data. No sign-up needed.

> **Status: v0.1 beta.** The Clients module is complete. Projects, Tasks and Invoices are in progress.

## Features (v0.1)

- Email + password auth (Auth.js v5) with a one-click demo account
- Every user gets their own workspace; all data is scoped to it
- Clients: create, edit, delete (with confirmation), details page
- Client search and filters
- Toast notifications and validation errors
- Responsive layout (mobile cards, desktop table)

## Coming soon

- Projects linked to clients
- Tasks and Invoices
- Team members and roles

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS · shadcn/ui · Auth.js v5 · Prisma 7 · PostgreSQL (Neon) · Zod · Vercel

## How it's built

- **Multi-tenant by design:** every Server Action calls `requireWorkspace()` and scopes queries with the workspace from the session, never from the client.
- **Validation on the server:** Zod schemas for every form and for login (email is trimmed and lowercased).
- **Idempotent seed:** the demo data can be reset by re-running the seed.
- **Safe upgrades:** dependency upgrades go through a PR with a Vercel preview deploy.

## Run locally

```bash
git clone https://github.com/rahul0105/client-flow.git
cd client-flow
npm install
cp .env.example .env   # then fill in DATABASE_URL, AUTH_SECRET, AUTH_URL
npx prisma migrate dev --config prisma7.config.ts
npx prisma db seed --config prisma7.config.ts
npm run dev
```

Open http://localhost:3000

## Author

Rahul Chourasia · [LinkedIn](https://www.linkedin.com/in/rahul--chourasia/) · [Portfolio](https://rahulchourasia.in)
