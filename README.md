# FerayInteriors — Interactive 3D Architectural Villa Platform

> *Where Every Space Finds Its Light.*

## Architecture & Tech Stack
- **Framework:** Next.js 15 (App Router) + TypeScript
- **3D Engine:** Three.js + React Three Fiber (`@react-three/fiber`) + `@react-three/drei`
- **Styling & Typography:** Tailwind CSS v4 + `Cormorant Garamond` + `Manrope`
- **Database & ORM:** Local SQLite and Netlify Database (managed PostgreSQL) for deployments. Drizzle defines the deployed schema and migrations; existing Prisma queries use the matching PostgreSQL client on Netlify.
- **Validation & Security:** `zod` server validation + HTTP-only RBAC admin sessions (`SUPER_ADMIN`, `CONTENT_MANAGER`, `SALES_TEAM`) with hashed session tokens and audit logging

## Key Features Implemented
- **Interactive Two-Storey 3D Villa (`/`):**
  - Twilight Arrival Hero (`Beyond Interiors. Into Living.`) with `Explore the Villa` sequence and `Skip Sequence` option
  - Animated sliding slatted entrance gate + 4.6m-tall walnut pivot door (click in 3D or toggle via toolbar)
  - 10 navigable spatial zones across Exterior, Ground Floor (Foyer, Living, Kitchen, Dining, Study, Pool Deck), and First Floor (Mezzanine, Master Suite, Cantilevered Terrace)
  - Day / Evening / Feray Night lighting mode toggle
  - 8 clickable 3D furniture & architectural hotspots with bespoke specifications + `"Request Similar Design"` enquiry prefill
  - Standard HQ / Lite 3D performance mode + Fullscreen + WebGL fallback
- **Hybrid Business Pages:**
  - `/about`, `/services` (with interactive Budget Estimator), `/projects` & `/projects/[slug]` (with Before/After comparison slider), `/collections`, `/team`, `/testimonials`, `/contact` (consultation scheduler + WhatsApp), `/privacy`, `/terms`
- **Admin CMS & Enquiry Pipeline (`/admin`):**
  - Protected dashboard with lead status updates (`NEW` → `WON`/`LOST`), consultation bookings, project publishing, 3D hotspot overview, and audit logs.

## Local Setup
```bash
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

## Netlify Launch

- Netlify builds the PostgreSQL Prisma client from `prisma/schema.postgresql.prisma`. It supplies the branch connection automatically. Deploys apply the migrations in `netlify/database/migrations`, including the one-time reference seed (11 rooms, 45 materials, four showcase projects, and nine settings). Do not run `prisma db push` or `npm run db:seed` against the managed database.
- Configure `AUTH_SECRET` as a random Functions secret for consent IP hashing and `ADMIN_INIT_PASSWORD` as a production-only Functions secret. Choose a unique admin password between 16 and 128 characters. On the first successful sign-in at `/admin` as `studio@ferayinteriors.in`, the app creates Feray Admin with `SUPER_ADMIN` and stores an Argon2id hash. The bootstrap cannot create or reset a user once any user exists. Remove `ADMIN_INIT_PASSWORD` after setup. Do not set `ADMIN_SETUP_TOKEN` or `ALLOW_INSECURE_LOCAL_COOKIES` on Netlify.
- `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WHATSAPP_NUMBER` already default to the production website and studio number. Verify full studio addresses, contact details, and any Google Form URL and `entry.*` mappings in Admin Settings before enabling live lead sync. The seed lists the three studio cities, not street addresses.
- Verify the deploy preview before publishing. Once the custom domain serves the new deploy over HTTPS and the project is public, submit `/sitemap.xml` in Search Console and update the studio’s business and social profiles.

## Blueprint Documentation
- [3D Villa Master Blueprint](docs/3d-villa-master-blueprint.md)
