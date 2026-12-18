import { describe, it, expect, beforeEach } from "vitest";
import { hashPassword, verifyPassword, hasPermission } from "@/lib/auth";
import {
  checkRateLimit,
  resetRateLimitsForTests,
  validateUploadMagicBytes,
  verifyRequestOrigin,
} from "@/lib/security";

describe("Security & Cryptography", () => {
  beforeEach(() => {
    resetRateLimitsForTests();
  });

  it("hashes and verifies passwords with Argon2id", async () => {
    const hash = await hashPassword("Sup3rS3cure#Moonlight!");
    expect(hash.startsWith("$argon2id$v=19$m=19456,t=2,p=1$")).toBe(true);
    expect(await verifyPassword("Sup3rS3cure#Moonlight!", hash)).toBe(true);
    expect(await verifyPassword("WrongPassword!", hash)).toBe(false);
  });

  it("enforces strict role-based permission separation", () => {
    expect(hasPermission("SUPER_ADMIN", "audit:read")).toBe(true);
    expect(hasPermission("SUPER_ADMIN", "users:manage")).toBe(true);

    expect(hasPermission("CONTENT_MANAGER", "content:write")).toBe(true);
    expect(hasPermission("CONTENT_MANAGER", "catalogue:write")).toBe(true);
    expect(hasPermission("CONTENT_MANAGER", "enquiries:read")).toBe(false);
    expect(hasPermission("CONTENT_MANAGER", "audit:read")).toBe(false);

    expect(hasPermission("SALES_TEAM", "enquiries:read")).toBe(true);
    expect(hasPermission("SALES_TEAM", "enquiries:write")).toBe(true);
    expect(hasPermission("SALES_TEAM", "content:write")).toBe(false);
    expect(hasPermission("SALES_TEAM", "audit:read")).toBe(false);
  });

  it("enforces rate limiting and retry window", () => {
    const r1 = checkRateLimit("login:10.0.0.1", 2, 60_000);
    const r2 = checkRateLimit("login:10.0.0.1", 2, 60_000);
    const r3 = checkRateLimit("login:10.0.0.1", 2, 60_000);
    expect(r1.allowed).toBe(true);
    expect(r2.allowed).toBe(true);
    expect(r3.allowed).toBe(false);
    expect(r3.retryAfterSec).toBeGreaterThan(0);
  });

  it("validates upload magic bytes and rejects disguised executables", () => {
    const validPng = Buffer.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
    ]);
    const validGlb = Buffer.from("glTF\x02\x00\x00\x00\x20\x00\x00\x00", "binary");
    const fakeExe = Buffer.from("MZ\x90\x00fake-executable-payload", "binary");

    const pngRes = validateUploadMagicBytes(validPng);
    expect(pngRes.valid).toBe(true);
    if (pngRes.valid) expect(pngRes.mime).toBe("image/png");

    const glbRes = validateUploadMagicBytes(validGlb);
    expect(glbRes.valid).toBe(true);
    if (glbRes.valid) expect(glbRes.mime).toBe("model/gltf-binary");

    const exeRes = validateUploadMagicBytes(fakeExe);
    expect(exeRes.valid).toBe(false);
  });

  it("rejects mismatched cross-site Origin headers", () => {
    const goodReq = new Request("http://localhost:3000/api/enquiries", {
      method: "POST",
      headers: { host: "localhost:3000", origin: "http://localhost:3000" },
    });
    const badReq = new Request("http://localhost:3000/api/enquiries", {
      method: "POST",
      headers: { host: "localhost:3000", origin: "https://evil.example.com" },
    });
    expect(verifyRequestOrigin(goodReq)).toBe(true);
    expect(verifyRequestOrigin(badReq)).toBe(false);
  });
});
