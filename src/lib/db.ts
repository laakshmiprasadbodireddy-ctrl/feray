import { PrismaClient } from "@prisma/client";
import { getDatabase, MissingDatabaseConnectionError } from "@netlify/database";

function resolveManagedDatabase() {
  try {
    return getDatabase();
  } catch (error) {
    if (error instanceof MissingDatabaseConnectionError) return null;
    throw error;
  }
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const managedDatabase = resolveManagedDatabase();

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasourceUrl: managedDatabase?.connectionString,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
