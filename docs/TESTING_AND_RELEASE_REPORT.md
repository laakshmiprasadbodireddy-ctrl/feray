# Testing & Release Validation Report — The Moonlight Interiors (`HQ-MI-002`)

**Date:** 2026-11-29  
**Build Target:** Next.js 15.5.29 + TypeScript 5.8 + React Three Fiber 9 + Prisma 6.19

---

## 1. Automated Verification Executed (Observed Results)

| Check | Command / Scope | Observed Result |
| :--- | :--- | :--- |
| **TypeScript Static Check** | `npm run typecheck` (`tsc --noEmit`) | **PASS** — 0 errors |
| **Vitest Security, Validation & DB Suite** | `npm test` (`vitest run`) | **PASS** — 3 test files, **10/10 tests passed** (`validation.test.ts` 3/3, `security.test.ts` 5/5 including Argon2id, RBAC, rate limiter, upload magic bytes, CSRF origin; `database.integration.test.ts` 2/2 on isolated `prisma/test-qa.db`) |
| **Production Build** | `npm run build` (`next build`) | **PASS** — Compiled in 27.0s; 20 static/dynamic pages and 14 API routes built |
| **HTTP Route & Auth Gate Probe** | Live `next start -p 3000` (`http://localhost:3000`) | **PASS** — All 11 site routes returned `200`; `/api/catalogue` returned `5` materials, `8` furniture items, `3` collections; `/api/hotspots` returned `8` hotspots; unauthenticated `/api/admin/overview` returned `401`; unauthenticated `/api/admin/uploads` returned `403` |
| **Browser Desktop & Mobile Verification** | Browser subagent at `1440×900` and `390×844` on `http://localhost:3000` | **PASS** — Zero console/page errors; verified Arrival Hero, `"Explore the Villa"` Foyer entry, **Dollhouse Overview** (`9` room pins), **Live Material Switcher** (`Quartz` + `Walnut`), **Save Room** → `Board (1)` drawer, `/collections`, `/admin` (no exposed passwords), and `390×844` mobile layout |

---

## 2. Test Data & Environment Isolation
- Automated database integration tests run strictly against a temporary isolated file (`prisma/test-qa.db`) created in `beforeAll` and deleted in `afterAll`.
- Production notifications are skipped cleanly (`status: "SKIPPED_TEST"`) when `NODE_ENV=test` or `DISABLE_OUTBOUND_NOTIFICATIONS=true`.
- `prisma/seed.mjs` seeds **zero** admin passwords and **zero** fake customer records; `prisma/seed-test.mjs` is reserved for isolated test databases.

---

## 3. Honest Remaining Limitations & Pre-Deployment Blockers
1. **3D Assets:** Current 3D geometry consists of procedural Three.js architectural proxies (`AssetType: PROCEDURAL_PROXY`) rather than final Blender-authored photorealistic `.glb` models.
2. **PostgreSQL & Managed Backups:** Production deployment requires switching to `prisma/schema.postgresql.prisma`, running `npx prisma migrate deploy`, configuring PgBouncer/pooling, and testing encrypted daily restore drills.
3. **Production HTTPS Reverse Proxy:** Remove `ALLOW_INSECURE_LOCAL_COOKIES` from production `.env` and verify `Secure` session cookies behind the live TLS proxy.
4. **Company Verification Content:** Portfolio projects, team role slots, testimonial templates, and `SiteSetting` contact details remain placeholders awaiting verified company data.
5. **Load & Automated Playwright E2E Suite:** Browser verification was executed interactively via the browser agent; adding a headless Playwright CI script and k6 load test against staging PostgreSQL is recommended prior to public launch.
