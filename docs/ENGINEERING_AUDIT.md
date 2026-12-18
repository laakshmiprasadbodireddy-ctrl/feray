# The Moonlight Interiors — Engineering Audit (`HQ-MI-002`)

**Audit Date:** 2026-11-29  
**Audited Repository:** `C:\Users\thakk\.gemini\antigravity\scratch\moonlight-interiors`  
**Stack:** Next.js 15.5.x (App Router), TypeScript 5.8, React 19, React Three Fiber 9, Three.js 0.175, Tailwind CSS v4, Prisma 6.19 (SQLite dev)

---

## 1. Executive Summary

The initial build established the two-storey villa shell, hybrid page architecture, and Prisma-backed enquiry APIs. However, an independent source-code audit identified **critical security, data-governance, schema, testing, and 3D structural coherence gaps** that block public production deployment until remediated.

---

## 2. Findings by Severity

### Critical Findings

| ID | Area | File(s) & Evidence | Risk | Remediation Plan |
| :--- | :--- | :--- | :--- | :--- |
| **AUD-01** | Default Seeded Admin Credentials & UI Exposure | `prisma/seed.mjs` (lines 12–41), `src/components/admin/AdminDashboardClient.tsx` (lines 276–283) | Default password fallback (`MoonlightAdmin!2026`) and seeded credential list rendered publicly on `/admin` login screen. | Remove hardcoded production fallback and UI credential hints; add CLI/token-gated one-time admin provisioning; separate dev/test seeding from production. |
| **AUD-02** | SQLite Without Versioned Migrations or Production Constraints | `prisma/schema.prisma` (lines 7–10), missing `prisma/migrations/` | SQLite lacks concurrent production write scaling, migration history, indexes, customer FK relations, and PostgreSQL deployment readiness. | Introduce PostgreSQL-ready normalized schema (Customer, ConsentRecord, Material, Furniture, DesignCollection, Scene, SceneAsset, SavedDesign, Session, Notification, plus P2 operational models), indexes, and migration scripts. |
| **AUD-03** | Incomplete Server-Side RBAC & Session Revocation | `src/app/api/admin/overview/route.ts` (lines 5–49), `src/lib/auth.ts` (lines 72–112) | `/api/admin/overview` returned all enquiries, consultations, projects, and audit logs regardless of `session.role`; HMAC tokens cannot be revoked server-side on logout/compromise. | Enforce per-module `canAccessModule(session.role, ...)` filtering in `/api/admin/overview` and all CRUD endpoints; back sessions with revocable DB `Session` records + `Argon2id` password hashing + login rate limiting/lockout. |
| **AUD-04** | Test Verification Records Mixed Into Dev Database | `dev.db` (`MLI-26-887259`, `CON-26-483082`) | Automated/manual smoke-test leads were written directly into the main database without isolation. | Clean verification records, isolate automated tests to a dedicated `DATABASE_URL` test DB, and separate `seed-dev` from `seed-test`. |

### High Findings

| ID | Area | File(s) & Evidence | Risk | Remediation Plan |
| :--- | :--- | :--- | :--- | :--- |
| **AUD-05** | Missing Rate Limiting, Spam Protection & CSRF Origin Checks | `src/app/api/enquiries/route.ts`, `src/app/api/consultations/route.ts`, `src/app/api/auth/login/route.ts` | Public forms and admin login lack rate limiting, lockout, honeypot spam checks, and origin checks. | Add sliding-window rate limiter + login lockout, honeypot field validation, and origin verification helper. |
| **AUD-06** | Hardcoded Catalogue & 3D Hotspot Data Coupling | `src/lib/villa-data.ts`, `prisma/schema.prisma` (`VillaHotspot`) | Hotspots are standalone rows without reusable `Material` or `Furniture` catalogue references; collections/specs live in static TypeScript arrays. | Create `Material`, `Furniture`, `DesignCollection`, `Scene`, `SceneAsset` models and link `VillaHotspot` to catalogue records via stable foreign keys. |
| **AUD-07** | Missing Customer, Consent & Design Board Models | `prisma/schema.prisma`, `src/components/EnquiryContext.tsx` | Enquiries are flat rows with no `Customer` normalization, no separate enquiry vs. marketing `ConsentRecord`, and no saved design shortlist. | Normalize `Customer`, add explicit `ConsentRecord`, and implement persistent non-PII `SavedDesign` ("My Moonlight Design Board") attachable to enquiries. |
| **AUD-08** | 3D First-Floor Mezzanine Slab Intersecting Double-Height Void | `src/components/villa/VillaArchitecture.tsx` (lines 610–613) | Mezzanine slab at `[5.6, 3.85, -4.4]` (`12.4 × 11.0`) overlaps the foyer void (`X: -0.6..3.2`) and rear living double-height volume (`Z: -4..1.1`), while leaving a gap before the sky terrace (`Z: 1.1..4.3`). | Re-align mezzanine slab strictly behind `Z = -2.2` with a dedicated east gallery bridge (`X: 3.2..5.2`) connecting to the cantilevered terrace (`Z: 4.5..6.8`), keeping both Foyer and Living voids unobstructed. |
| **AUD-09** | Procedural Primitive 3D Geometry vs. GLB Assets | `src/components/villa/VillaArchitecture.tsx`, `src/components/villa/VillaFurniture.tsx` | Current 3D scene uses procedural Three.js geometries and procedural `CanvasTexture` maps, not Blender-authored photorealistic `.glb` models. | Document honestly in `3D_ENGINE_VALIDATION.md`; add `SceneAsset` GLB pipeline support + Dollhouse Overview mode + interactive material switcher while clearly labeling procedural proxy geometry until final GLBs are supplied. |

### Medium Findings

| ID | Area | File(s) & Evidence | Risk | Remediation Plan |
| :--- | :--- | :--- | :--- | :--- |
| **AUD-10** | Missing Automated Test Suite | `package.json` | Only `tsc --noEmit`, `next build`, and ad-hoc PowerShell/browser smoke tests existed. | Add `Vitest` unit, validation, RBAC authorization, and database integration tests. |
| **AUD-11** | Missing File Upload Endpoint & MIME/Magic-Byte Validation | `src/app/admin/page.tsx` | Admin CMS lacked secure image/asset upload with byte-signature verification. | Add `/api/admin/uploads` with RBAC authorization, size limits, and magic-byte MIME validation. |
| **AUD-12** | Visual Design System 2.0 Refinements | `src/app/globals.css`, `src/components/*` | Canvas used `#FAF8F4`/`#EDE5D8` instead of `#F7F4EE`/`#E7DED0` with `clamp()` typography, Walnut primary actions, and restrained champagne accents. | Align CSS tokens, typography scale, keyboard focus rings, and restrained luxury hierarchy. |
