# Lady SaaS Architecture (v1 plan)

## Product Goal
A scalable career operating system that can be sold as a SaaS to individuals, coaches, and recruiting teams.

## Tech Stack
- **Frontend:** Next.js (App Router) + TypeScript + Tailwind
- **Backend:** Next.js Route Handlers / Server Actions
- **DB:** PostgreSQL + Prisma
- **Auth:** NextAuth or Clerk (to choose)
- **Billing:** Stripe (subscriptions + entitlements)
- **Infra:** Vercel + managed Postgres (Neon/Supabase/RDS)

## Multi-Tenant Model
- `User` belongs to many `Workspace`s through `Membership`
- Every business record contains `workspaceId`
- API layer enforces tenant boundary on every request

## SaaS Milestones
1. **Foundation**
   - auth, workspace creation, RBAC
   - leads/applications CRUD
2. **Core Product**
   - task board, reminder engine, activity feed
   - resume/cover-letter asset versions
3. **Revenue Layer**
   - Stripe checkout + plans
   - usage limits and feature flags
4. **Moat Features**
   - AI tailoring workflows
   - ATS connectors (Greenhouse/Lever/workday import)

## Security Baseline
- Per-tenant authorization checks in API handlers
- Audit logs for role changes and data exports
- Encryption at rest (DB provider) + TLS in transit
- Secrets via env vars only

## Next Build Step
Implement authentication + real data CRUD + protected dashboard pages.
