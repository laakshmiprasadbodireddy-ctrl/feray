# Security Hardening Report — The Moonlight Interiors

## 1. Controls Implemented (`HQ-MI-002`)
| Control | Implementation | Verification |
| :--- | :--- | :--- |
| **Password Hashing** | Argon2id (`@noble/hashes/argon2.js`, `m=19456`, `t=2`, `p=1`, 16-byte random salt, `timingSafeEqual`) in `src/lib/auth.ts` | Covered by `tests/security.test.ts` |
| **Zero Default Production Credentials** | Removed hardcoded passwords from `prisma/seed.mjs`, `.env*`, and `/admin` login UI. Added `scripts/provision-admin.mjs` and token-gated `POST /api/auth/setup` (refuses if any user exists). | Verified in code & seed output |
| **Revocable Server-Side Sessions** | Opaque 256-bit token hashed via SHA-256 into Prisma `Session` table (`expiresAt`, `revokedAt`). Logout revokes session server-side. | Covered by `tests/database.integration.test.ts` |
| **Cookie Security** | `HttpOnly`, `SameSite=Lax`, `Secure` enforced in production (`NODE_ENV=production` unless explicit local dev `ALLOW_INSECURE_LOCAL_COOKIES=true` in `.env`). | Verified in `src/lib/auth.ts` |
| **Brute-Force & Rate Limiting** | Sliding-window IP rate limits on `/api/auth/login` (10/15m), `/api/enquiries` (8/10m), `/api/consultations` (6/10m); 5 failed logins trigger 15-minute `lockedUntil`. | Covered by `tests/security.test.ts` |
| **Optional MFA (TOTP)** | RFC 6238 6-digit TOTP check (`verifyTotpCode`) integrated into `/api/auth/login` and `/admin` UI when `user.mfaEnabled=true`. | Implemented in `src/lib/auth.ts` |
| **Strict Server-Side RBAC** | Fine-grained `hasPermission(role, permission)` enforced across `/api/admin/overview`, `/api/enquiries`, `/api/catalogue`, `/api/projects`, and `/api/admin/uploads`. | Covered by `tests/security.test.ts` |
| **CSRF Origin Verification** | `verifyRequestOrigin` validates `Origin` against `Host` / `NEXT_PUBLIC_SITE_URL` on state-changing requests. | Covered by `tests/security.test.ts` |
| **Upload Magic-Byte Validation** | `/api/admin/uploads` checks binary signatures (`JPEG`, `PNG`, `WEBP`, `GLB`, `PDF`), enforces size limits, and stores outside executable routes in `storage/uploads/`. | Covered by `tests/security.test.ts` |
| **Privacy & Consent Separation** | Separate `enquiryConsent` and `marketingConsent` in `ConsentRecord`, plus `/api/privacy/delete-request` anonymization workflow. | Covered by `tests/validation.test.ts` & DB test |

## 2. Remaining Pre-Production Deployment Blockers
- **Managed PostgreSQL & Backups:** Provision managed PostgreSQL, run `prisma migrate deploy --schema=prisma/schema.postgresql.prisma`, and verify encrypted backup restoration.
- **HTTPS Reverse Proxy Testing:** Verify `Secure` cookie behavior behind the actual production TLS proxy with `ALLOW_INSECURE_LOCAL_COOKIES` unset.
- **External Object Storage / AV Scan:** For high-volume public deployments, forward validated uploads from `storage/uploads/` to S3/R2/Cloudinary with malware scanning.
