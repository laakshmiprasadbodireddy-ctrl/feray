# Backend & Data Architecture — The Moonlight Interiors

## 1. Modular Monolith Design
All API endpoints reside within Next.js App Router route handlers (`src/app/api/*`) backed by Prisma ORM (`src/lib/db.ts`) without unnecessary microservices.

## 2. Customer Journey Data Flow
1. **3D Exploration & Design Board (`/api/hotspots`, `/api/catalogue`, `/api/design-board`):**
   - Visitors browse rooms, catalogue materials, and furniture items; saved items persist to `SavedDesign` under an opaque `boardToken` with zero PII.
   - Consent-aware first-party telemetry (`/api/analytics`) persists `AnalyticsEvent` records **only** when `consentGranted === true`.
2. **Enquiry & Consultation Pipeline (`/api/enquiries`, `/api/consultations`):**
   - Server validates payload via Zod (`src/lib/validation.ts`), checks honeypot (`websiteUrl`) and sliding-window rate limits (`src/lib/security.ts`).
   - Executes a **single Prisma database transaction (`$transaction`)** to:
     - Find or create a `Customer` CRM record (matched by phone/email).
     - Record separate `ConsentRecord` flags (`enquiryConsent` required vs. `marketingConsent` optional) with salted IP hash and policy version.
     - Link optional `SavedDesign` shortlist.
     - Create `Enquiry` / `Consultation` with duplicate-lead detection (24h window).
     - Queue internal/outbound `Notification` (`SKIPPED_TEST` when `NODE_ENV=test` or `DISABLE_OUTBOUND_NOTIFICATIONS=true`).
3. **Privacy Deletion Workflow (`/api/privacy/delete-request`):**
   - Anonymizes matching `Enquiry` PII (`deletedAt`, `[REDACTED]`), revokes `ConsentRecord` entries, and writes an immutable `AuditLog` entry.
4. **Admin Operations (`/api/admin/overview`, `/api/projects`, `/api/catalogue`, `/api/admin/uploads`):**
   - Enforces per-role RBAC (`hasPermission`) and writes immutable `AuditLog` entries on mutations.
