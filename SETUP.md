# Lady SaaS Setup

## 1) Install and run
```bash
npm install
npm run dev -- --port 3001
```

## 2) Configure env vars
Copy `.env.example` to `.env.local` and fill values.

## 3) Prisma (when DB is ready)
```bash
npx prisma generate
npx prisma migrate dev --name init
```

## 4) Clerk auth
- Create app in Clerk dashboard
- Add keys to `.env.local`
- Ensure allowed redirect URLs include:
  - `http://localhost:3001/sign-in`
  - `http://localhost:3001/sign-up`
  - `http://localhost:3001/dashboard`

## 5) Stripe scaffold
- Add `STRIPE_SECRET_KEY`
- Replace `price_placeholder` in `src/app/api/billing/checkout/route.ts` with your real price id.

## Notes
- Without `DATABASE_URL`, app uses file-backed dev store (`data/devdb.json`).
- API routes are already tenant-aware and auth-protected.
