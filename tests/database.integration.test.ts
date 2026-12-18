import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "@/lib/auth";

const TEST_DB_PATH = path.resolve(process.cwd(), "prisma", "test-qa.db");
const TEST_DB_URL = `file:${TEST_DB_PATH.replace(/\\/g, "/")}`;

let prisma: PrismaClient;

describe("Isolated Database Integration Tests", () => {
  beforeAll(() => {
    if (fs.existsSync(TEST_DB_PATH)) fs.unlinkSync(TEST_DB_PATH);
    execSync("npx prisma db push --skip-generate", {
      env: { ...process.env, DATABASE_URL: TEST_DB_URL },
      stdio: "pipe",
    });
    prisma = new PrismaClient({
      datasources: { db: { url: TEST_DB_URL } },
    });
  });

  afterAll(async () => {
    await prisma?.$disconnect();
    if (fs.existsSync(TEST_DB_PATH)) fs.unlinkSync(TEST_DB_PATH);
  });

  it("persists Customer, separate ConsentRecord, Enquiry, SavedDesign, and skipped test Notification in one transaction", async () => {
    const board = await prisma.savedDesign.create({
      data: {
        boardToken: "ml-qa-board-0001",
        roomsJson: JSON.stringify(["Entrance Foyer"]),
        hotspotsJson: JSON.stringify(["Modular Bouclé Living Sofa"]),
      },
    });

    const result = await prisma.$transaction(async (tx) => {
      const customer = await tx.customer.create({
        data: {
          name: "QA Integration Client",
          phone: "+91 90000 12345",
          email: "qa@example.invalid",
          city: "Test Metro",
        },
      });

      const consent = await tx.consentRecord.create({
        data: {
          customerId: customer.id,
          enquiryConsent: true,
          marketingConsent: false,
          policyVersion: "v1.0",
        },
      });

      const enquiry = await tx.enquiry.create({
        data: {
          referenceCode: "QA-26-000001",
          customerId: customer.id,
          savedDesignId: board.id,
          fullName: customer.name,
          phone: customer.phone,
          email: customer.email,
          projectType: "Residential",
          budgetRange: "₹1.5 Cr – ₹3 Cr",
          notes: "QA integration verification.",
        },
      });

      const notification = await tx.notification.create({
        data: {
          channel: "INTERNAL",
          recipient: "studio-advisory",
          template: "NEW_ENQUIRY_ALERT",
          payloadJson: JSON.stringify({ referenceCode: enquiry.referenceCode }),
          status: "SKIPPED_TEST",
        },
      });

      return { customer, consent, enquiry, notification };
    });

    expect(result.enquiry.customerId).toBe(result.customer.id);
    expect(result.enquiry.savedDesignId).toBe(board.id);
    expect(result.consent.enquiryConsent).toBe(true);
    expect(result.consent.marketingConsent).toBe(false);
    expect(result.notification.status).toBe("SKIPPED_TEST");
  });

  it("supports server-side session creation and immediate revocation", async () => {
    const pwHash = await hashPassword("TestAdminPass!999");
    const user = await prisma.user.create({
      data: {
        email: "qa-admin@example.invalid",
        name: "QA Admin",
        role: "SUPER_ADMIN",
        passwordHash: pwHash,
      },
    });

    const session = await prisma.session.create({
      data: {
        tokenHash: "sha256-qa-token-hash",
        userId: user.id,
        expiresAt: new Date(Date.now() + 3600_000),
      },
    });
    expect(session.revokedAt).toBeNull();

    const revoked = await prisma.session.update({
      where: { id: session.id },
      data: { revokedAt: new Date() },
    });
    expect(revoked.revokedAt).not.toBeNull();
  });
});
