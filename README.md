# Asif Hasan Ansari - Cybersecurity Portfolio CMS

Production-grade Next.js 14 App Router platform with a public cybersecurity portfolio and protected admin CMS.

## Stack
- Next.js 14 + TypeScript + Tailwind + Framer Motion
- Prisma ORM + PostgreSQL (recommended: Neon)
- NextAuth v5 credentials login (admin only)
- Zod validation on APIs

## Features
- Public: landing, about, projects, writeups markdown rendering, secure contact form
- Admin: dashboard, project/writeup/profile/contact management views
- Security: CSP + secure headers, route-level auth checks, rate limiting, upload MIME+magic-byte validation, markdown sanitize, audit logs
- Privacy analytics: aggregate page views stored in DB, admin analytics panel
- Extras: `/api/health`, writeup export endpoint, sitemap/robots

## Setup
1. `cp .env.example .env`
2. Fill env values (use Neon PostgreSQL).
3. `npm install`
4. `npx prisma migrate dev --name init`
5. Create first admin user row in DB (`User` table) with your email.
6. Generate admin password hash:
   - `node -e "console.log(require('bcryptjs').hashSync('StrongPassphrase123!', 12))"`
   - Set as `ADMIN_PASSWORD_HASH`.
7. `npm run db:seed`
8. `npm run dev`

## Deployment (Vercel + Neon)
1. Push repo to GitHub.
2. Create Neon project and copy pooled connection string into `DATABASE_URL`.
3. Import repo into Vercel.
4. Add env vars from `.env.example` in Vercel dashboard.
5. Set build command: `npm run build`.
6. Run migrations as part of deploy pipeline or with `npx prisma migrate deploy`.

## Security Notes
- No external tracker/CDN usage.
- Markdown is sanitized with `rehype-sanitize` before render.
- File uploads are restricted to png/jpg/webp with magic-byte validation.
- Admin and admin APIs are protected by middleware + server-side checks.
- Rate limiting applied to contact, analytics, and admin write endpoints.

## Folder Structure
- `app/(public)` public pages and writeup routes
- `app/admin` protected admin UI
- `app/api` route handlers (health/contact/analytics/upload/admin)
- `lib/security` authz, rate limiting, upload checks
- `lib/validation` zod schemas
- `prisma` schema + seed
