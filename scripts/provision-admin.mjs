import crypto from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { argon2idAsync } from "@noble/hashes/argon2.js";

const prisma = new PrismaClient();

async function hashArgon2id(password) {
  const salt = crypto.randomBytes(16);
  const derived = await argon2idAsync(password, salt, {
    t: 2,
    m: 19456,
    p: 1,
    dkLen: 32,
  });
  return `$argon2id$v=19$m=19456,t=2,p=1$${salt.toString("base64")}$${Buffer.from(
    derived
  ).toString("base64")}`;
}

async function main() {
  const email = (process.argv[2] || "").trim().toLowerCase();
  const name = (process.argv[3] || "Studio Administrator").trim();
  const role = (process.argv[4] || "SUPER_ADMIN").trim().toUpperCase();

  if (!email || !email.includes("@")) {
    console.error(
      "Usage: node scripts/provision-admin.mjs <email> [name] [SUPER_ADMIN|CONTENT_MANAGER|SALES_TEAM]"
    );
    process.exit(1);
  }

  if (!["SUPER_ADMIN", "CONTENT_MANAGER", "SALES_TEAM"].includes(role)) {
    console.error("Invalid role. Allowed: SUPER_ADMIN, CONTENT_MANAGER, SALES_TEAM");
    process.exit(1);
  }

  const providedPassword = process.env.ADMIN_INIT_PASSWORD;
  const password =
    providedPassword && providedPassword.length >= 12
      ? providedPassword
      : crypto.randomBytes(15).toString("base64url");

  const passwordHash = await hashArgon2id(password);

  const user = await prisma.user.upsert({
    where: { email },
    update: { name, role, passwordHash, isActive: true, failedLoginAttempts: 0, lockedUntil: null },
    create: { email, name, role, passwordHash },
  });

  await prisma.auditLog.create({
    data: {
      userId: user.id,
      userEmail: user.email,
      action: "PROVISION_ADMIN",
      entityType: "User",
      entityId: user.id,
      details: `Provisioned role=${role} via CLI`,
    },
  });

  console.log(`Provisioned ${user.email} (${user.role}).`);
  if (!providedPassword) {
    console.log(`Generated one-time initial password (store securely, not saved anywhere): ${password}`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
