# ClientFlow

A multi-tenant workspace for freelancers and small agencies to manage clients, projects and invoices.

**Live demo:** https://client-flow-beryl.vercel.app
Click **"Try the demo"** on the home page or the login page to explore with sample data. No sign-up needed.

> **Status: v0.1 beta.** The Clients module is complete. Projects, Tasks and Invoices are in progress.

## Screenshots

| Landing page                                  | Clients                                       |
| --------------------------------------------- | --------------------------------------------- |
| ![Landing page](docs/screenshots/landing.png) | ![Clients list](docs/screenshots/clients.png) |

<img src="docs/screenshots/mobile.png" alt="Mobile view" width="280" />

## Features (v0.1)

- Public landing page with a waitlist for upcoming modules
- Email + password auth (Auth.js v5) with a one-click demo account
- Every user gets their own workspace; all data is scoped to it
- Clients: create, edit, delete (with confirmation), details page
- Clients toolbar: debounced search, filter popover, sort, list/grid view
- Toast notifications, loading, empty and validation states
- Responsive layout (mobile cards, desktop table)
- End-to-end tests with Playwright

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
- **Tested end to end:** Playwright tests cover sign-up and sign-in, creating a client (including server-side validation), and **workspace isolation**: a second user gets a real HTTP 404 when opening another workspace's client URL.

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

## Testing

```bash
npm run test:e2e      # run all Playwright tests (starts the dev server)
npm run test:e2e:ui   # open Playwright UI mode
```

The tests create real users, so they must run against a **local** database (the `DATABASE_URL` in `.env`), never production.

| Test                          | What it checks                                 |
| ----------------------------- | ---------------------------------------------- |
| `landing.spec.ts`             | Landing page renders and links to sign-up      |
| `auth.spec.ts`                | Register, sign out, sign back in               |
| `clients.spec.ts`             | Empty state, validation error, create a client |
| `workspace-isolation.spec.ts` | Another workspace's client returns 404         |

## Known issues

- The login form can be submitted before the page finishes loading its JavaScript, which shows "Invalid email or password". Fix planned: disable the button until the form is ready.
- The demo account is shared, so anyone can edit its data. It is reset by re-running the seed.

## Author

Rahul Chourasia · [LinkedIn](https://www.linkedin.com/in/rahul--chourasia/) · [Portfolio](https://rahulchourasia.in)
