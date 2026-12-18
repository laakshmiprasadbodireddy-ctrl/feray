import { describe, it, expect } from "vitest";
import {
  enquirySchema,
  materialSchema,
  savedDesignSchema,
  analyticsEventSchema,
} from "@/lib/validation";

describe("Input Validation & Schemas", () => {
  it("requires explicit enquiryConsent and rejects honeypot spam", () => {
    const missingConsent = enquirySchema.safeParse({
      fullName: "Test Visitor",
      phone: "+91 9876543210",
      projectType: "Residential",
      budgetRange: "₹75L – ₹1.5 Cr",
      notes: "Looking for living room design.",
      enquiryConsent: false,
    });
    expect(missingConsent.success).toBe(false);

    const spamBot = enquirySchema.safeParse({
      fullName: "Bot",
      phone: "+91 9876543210",
      projectType: "Residential",
      budgetRange: "₹75L – ₹1.5 Cr",
      notes: "Spam payload",
      enquiryConsent: true,
      websiteUrl: "http://spam.invalid",
    });
    expect(spamBot.success).toBe(false);

    const valid = enquirySchema.safeParse({
      fullName: "Anya Rao",
      phone: "+91 9876543210",
      projectType: "Turnkey",
      budgetRange: "₹1.5 Cr – ₹3 Cr",
      notes: "Two-storey villa turnkey interiors.",
      enquiryConsent: true,
      marketingConsent: false,
    });
    expect(valid.success).toBe(true);
  });

  it("enforces integer minor currency units on material catalogue items", () => {
    const floatRejected = materialSchema.safeParse({
      code: "MAT-999",
      name: "Test Stone",
      category: "Flooring",
      materialType: "Travertine",
      colour: "Ivory",
      finish: "Honed",
      unitPriceMinor: 680.5,
    });
    expect(floatRejected.success).toBe(false);

    const intAccepted = materialSchema.safeParse({
      code: "MAT-999",
      name: "Test Stone",
      category: "Flooring",
      materialType: "Travertine",
      colour: "Ivory",
      finish: "Honed",
      unitPriceMinor: 68000,
    });
    expect(intAccepted.success).toBe(true);
  });

  it("validates Design Board and Analytics payloads", () => {
    expect(
      savedDesignSchema.safeParse({
        boardToken: "ml-12345678-abcd",
        rooms: ["Entrance Foyer"],
        hotspots: ["Modular Bouclé Living Sofa"],
      }).success
    ).toBe(true);

    expect(
      analyticsEventSchema.safeParse({
        eventName: "room_visited",
        roomId: "foyer",
        consentGranted: true,
      }).success
    ).toBe(true);
  });
});
