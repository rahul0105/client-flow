@AGENTS.md

# ClientFlow

Multi-tenant SaaS for freelancers and agencies: clients, projects, tasks, invoices.
Developer: Rahul Chourasia (learning while building, preparing for frontend interviews).

**Full brief:** `docs/PROJECT_BRIEF.md`. Read it before starting any new feature.
**Design boards:** `docs/design/`. Inspect the relevant board before building a screen.

## Current priority

v0.1 live demo by Sat Dec 19, 2026 (portfolio + first public version).
This week: Deploy (Vercel + Neon) and seed demo data → Clients toolbar (popover, search, filter, sort, list/grid) → landing page at `/` → 3 Playwright tests + README.
After v0.1: Projects (v0.2) → Tasks + Invoices (v0.3).
Do not start other deferred features (calendar, team, notifications, billing) unless asked. The landing page at `/` is in scope for v0.1.

## Deployment

- Hosting: Vercel (Hobby, demo only, non-commercial). Database: Neon Postgres (Singapore).
- Env vars: `DATABASE_URL`, `AUTH_SECRET`, `AUTH_URL`. Names only; never real values.
- Prisma config file is `prisma7.config.ts`. Generated client lives in `/generated` (gitignored), so it must be generated on install/build.
- Migrations in production: `npx prisma migrate deploy` (never `migrate dev` or `migrate reset` against Neon).

## Workflow

1. Inspect the relevant files before changing anything. Never assume names or paths.
2. Explain the plan simply and list the files you will change. Wait for approval.
3. Learning mode: let Rahul write the first version of one file, then review his `git diff`.
4. Make one focused change at a time.
5. Run `npm run lint`, `npx tsc --noEmit` and `npm run build` (and the tests, once Playwright is set up). Report results.
6. Wait for approval before the next step.

## Non-negotiable rules

- Every business query is scoped to the workspace from `requireWorkspace()`. Never trust `workspaceId`, `userId` or role from the client.
- Do not modify files in `src/components/ui/` (shadcn/Base UI). Use their APIs correctly.
- Auth: do not change JWT/session callbacks or `src/types/next-auth.d.ts`. Changes inside `authorize()` in `src/auth.ts` only with Rahul's explicit approval. Login input is validated with `loginSchema` (`src/lib/validation/auth.ts`).
- Do not upgrade next-auth (5.0.0-beta.32) or Prisma (7.10.0). Use the existing adapter setup in `src/lib/db/prisma.ts`.
- Owner = `WorkspaceMember.role = OWNER`. Do not add `ownerId` to Workspace.
- Money uses Prisma `Decimal`, never floats.
- Never run `prisma migrate reset` or other destructive commands without approval.
- Never read, print or commit secrets from `.env` files.
- No fake statistics or testimonials in the product UI or landing page. Seeded data is allowed only inside the clearly labelled demo account.
- Respect existing file name casing (`Sidebar.tsx`, `Header-actions.tsx`), `lib/validation/` (singular), `components/layouts/` (plural).
- Prefer Server Components; explain every `"use client"`.
- Every feature ships with loading, empty, error and validation states, and tests.

## Git habits

- Run `git restore next-env.d.ts` before every commit (Next.js changes it on `npm run dev`).
- Delete old code; never leave commented-out code. Git keeps the history.
- `git add` specific paths and check `git status` before committing. Never commit `.env*` (except `.env.example`).
- Commit messages: `feat:`, `fix:`, `chore:`, `docs:`, `test:`.
- No special characters (arrows, emoji) in code comments.
