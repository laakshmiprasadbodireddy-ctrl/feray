# Database Schema Review — The Moonlight Interiors

## 1. Dual-Schema Strategy (Dev SQLite + Production PostgreSQL)
- **Local Dev & Automated Integration Tests:** `prisma/schema.prisma` (`provider = "sqlite"`) with versioned migrations in `prisma/migrations/20261129110523_init_normalized_architecture/migration.sql`.
- **Production Deployment:** `prisma/schema.postgresql.prisma` (`provider = "postgresql"`) ready for managed PostgreSQL with connection pooling (PgBouncer / Prisma Accelerate).

## 2. Entity Inventory & Priority Coverage
- **P0 (Implemented):** `User`, `RolePermission`, `Session`, `Customer`, `ConsentRecord`, `Enquiry`, `Consultation`, `Project`, `ProjectImage`, `VillaHotspot`, `Scene`, `AuditLog`.
- **P1 (Implemented):** `Service`, `TeamMember`, `Testimonial`, `DesignCollection`, `Material`, `Furniture`, `SceneAsset`, `SavedDesign`, `Notification`, `AnalyticsEvent`, `SiteSetting`.
- **P2 (Modeled for Operational Expansion):** `SiteVisit`, `Quote`, `QuoteItem`, `ProjectMilestone`.

## 3. Data Integrity Rules Enforced
- **Public Identifiers:** Non-sequential UUIDs (`@id @default(uuid())`) across all entities.
- **Monetary Values:** Stored strictly as integer minor units (`unitPriceMinor`, `basePriceMinor`, `subtotalMinor`, `taxMinor`, `totalMinor`) — never floating-point.
- **Timestamps:** Stored in UTC (`DateTime @default(now())`, `@updatedAt`).
- **Indexes:** Composite indexes on `[status, createdAt]`, `[role, isActive]`, `[category, active]`, `[roomId, active]`, `[userId, revokedAt]`, `[customerId]`.
- **Soft Deletion:** `deletedAt` supported on `User`, `Customer`, `Enquiry`, `Consultation`, and `Project`.
- **Backup & Restore Requirement (Production Deployment Gate):** Automated daily encrypted PostgreSQL snapshots (`pg_dump` / managed cloud snapshots) and periodic staging restore drills must be configured before public launch.
