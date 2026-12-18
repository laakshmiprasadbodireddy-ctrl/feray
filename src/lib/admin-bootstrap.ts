import { createHash, timingSafeEqual } from "node:crypto";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/netlify-db";
import { AuditLog, User } from "../../db/schema";
import { hashPassword } from "@/lib/auth";
import { managedDatabase } from "@/lib/db";

const adminEmail = "studio@ferayinteriors.in";

export async function provisionInitialAdmin(email: string, password: string, ipAddress: string) {
  const initialPassword = process.env.ADMIN_INIT_PASSWORD;
  if (!managedDatabase || email !== adminEmail || !initialPassword || initialPassword.length < 16) {
    return null;
  }
  const expected = createHash("sha256").update(initialPassword).digest();
  const supplied = createHash("sha256").update(password).digest();
  if (!timingSafeEqual(expected, supplied)) return null;

  const passwordHash = await hashPassword(password);
  const database = drizzle({ client: managedDatabase });
  return database.transaction(async (transaction) => {
    await transaction.execute(sql`select pg_advisory_xact_lock(735112, 1)`);
    const [existingUser] = await transaction.select({ id: User.id }).from(User).limit(1);
    if (existingUser) return null;

    const [user] = await transaction.insert(User).values({
      email: adminEmail,
      name: "Feray Admin",
      role: "SUPER_ADMIN",
      passwordHash,
    }).returning();

    await transaction.insert(AuditLog).values({
      userId: user.id,
      userEmail: user.email,
      action: "BOOTSTRAP_SUPER_ADMIN",
      entityType: "User",
      entityId: user.id,
      ipAddress,
    });
    return user;
  });
}
