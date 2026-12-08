# The Coding Science

Animated, hands-on coding and AI courses for students in grades 5–12, with verifiable certificates.

Built with Next.js 15 (App Router), React 19, Tailwind CSS v4, Prisma, and Razorpay.

## Quick start

```bash
npm install
cp .env.example .env        # defaults work for local dev
npm run db:push             # creates prisma/dev.db (SQLite)
npm run dev                 # http://localhost:3000
```

In development:

- **Payments are mocked** when Razorpay keys are empty. Buying a pass unlocks access instantly.
- **Emails are printed to the terminal** when `RESEND_API_KEY` is empty (for example, password reset links).

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build (local, SQLite) |
| `npm run build:prod` | Production build for deployment: switches Prisma to PostgreSQL, runs migrations, builds |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run smoke` | End-to-end smoke test against a running dev server (`node scripts/smoke.mjs http://localhost:3000`) |
| `npm run db:push` | Sync the SQLite schema in development |
| `npm run db:studio` | Browse the database |

## Project structure

```
prisma/
  schema.prisma          Parent, Learner, LessonProgress, Certificate, Purchase, PasswordResetToken
  migrations/            PostgreSQL migrations (production)
scripts/
  smoke.mjs              End-to-end journey test
  use-postgres.mjs       Switches the Prisma provider to PostgreSQL at deploy time
src/
  app/                   Pages and API routes (see below)
  components/            UI, forms, checkout, lesson player (story/explain/quiz/puzzle/code steps)
  content/               Courses as typed data. Bands, course list, lessons, steps
  lib/                   auth, access (passes), progress, payments, certificates, email, rate limits
  middleware.ts          Redirects signed-out visitors away from /dashboard
```

### Pages

| Route | Purpose |
|---|---|
| `/` | Home |
| `/courses` | Catalog with grade-band and topic filters |
| `/courses/[slug]` | Course details, outline, progress, certificate claim |
| `/courses/[slug]/[lesson]` | Lesson player (free module, paywall, or "in production") |
| `/pricing` | Free, Monthly and Yearly passes with Razorpay checkout |
| `/signup`, `/login`, `/forgot-password`, `/reset-password` | Parent accounts |
| `/dashboard` | Learner switcher, progress, certificates, billing |
| `/verify`, `/certificates/[code]` | Public certificate verification and PDF download |
| `/about`, `/contact`, `/privacy`, `/terms` | Info and legal |

### API

`/api/auth/{signup,login,logout,forgot,reset}`, `/api/learners`, `/api/progress`, `/api/certificates`,
`/api/certificates/[code]/pdf`, `/api/payments/{order,verify,webhook}`.

## Business rules

- A **parent or guardian** owns the account and gives consent (DPDP Act 2023 / COPPA). Up to **4 learners** per account.
- The **first module of every course is free**. Everything else needs a pass (monthly ₹299 / yearly ₹2,499). Buying again adds time on top.
- A **certificate** is issued only when every lesson in a course is published and completed.
- Lessons without `steps` show as "In production".

## Adding course content

Courses live in `src/content/courses/*.ts` as typed data (`src/content/types.ts`). To publish a lesson, add a `steps` array to it.
Step kinds: `story`, `explain`, `quiz`, `puzzle` and `code` (Python runs in the browser via Pyodide; set `expectOutput` to auto-check).
Register new course files in `src/content/index.ts`.

## Deploying (Vercel + PostgreSQL)

1. Create a PostgreSQL database (Neon or Supabase, Mumbai region if possible) and copy its connection string.
2. Import the repo into Vercel. `vercel.json` already sets the build command to `npm run build:prod` and the region to Mumbai (`bom1`).
3. Set environment variables in Vercel:

   | Variable | Value |
   |---|---|
   | `DATABASE_URL` | PostgreSQL connection string |
   | `AUTH_SECRET` | `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
   | `NEXT_PUBLIC_SITE_URL` | `https://your-domain` |
   | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | From the Razorpay dashboard |
   | `RAZORPAY_WEBHOOK_SECRET` | From the webhook you create in step 4 |
   | `RESEND_API_KEY`, `EMAIL_FROM` | From Resend (verify your sending domain) |
   | `NEXT_PUBLIC_CONTACT_EMAIL` | Your support address |

4. In Razorpay → Settings → Webhooks, add `https://your-domain/api/payments/webhook` with events
   `payment.captured`, `order.paid` and `payment.failed`.
5. Deploy. Migrations in `prisma/migrations` run automatically during the build.

Changing the schema later: edit `prisma/schema.prisma`, then generate a new PostgreSQL migration
(`node scripts/use-postgres.mjs && npx prisma migrate dev --name <change>` against a Postgres dev database), and switch the provider back to `sqlite` before committing.

## Security notes

- Passwords hashed with bcrypt. Sessions are signed HS256 JWTs in HTTP-only cookies.
- Rate limits on login, signup and password reset. These are in memory, so use Upstash Redis for multi-instance deployments.
- Strict security headers including CSP and HSTS (`next.config.ts`).
- Razorpay payments verified by signature (checkout) and by webhook HMAC.
