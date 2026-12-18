# FerayInteriors — Interactive 3D Architectural Villa Platform

> *Where Every Space Finds Its Light.*

## Architecture & Tech Stack
- **Framework:** Next.js 15 (App Router) + TypeScript
- **3D Engine:** Three.js + React Three Fiber (`@react-three/fiber`) + `@react-three/drei`
- **Styling & Typography:** Tailwind CSS v4 + `Cormorant Garamond` + `Manrope`
- **Database & ORM:** Prisma ORM (`SQLite` locally out-of-the-box; switch `prisma/schema.prisma` provider to `postgresql` for cloud Postgres)
- **Validation & Security:** `zod` server validation + HMAC-signed HTTP-only RBAC admin sessions (`SUPER_ADMIN`, `CONTENT_MANAGER`, `SALES_TEAM`) + audit logging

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
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

## Blueprint Documentation
- [3D Villa Master Blueprint](docs/3d-villa-master-blueprint.md)
