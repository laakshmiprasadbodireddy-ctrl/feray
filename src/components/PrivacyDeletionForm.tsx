"use client";

import React, { useState } from "react";
import {
  generateClientRefCode,
  submitLeadDirectToGoogleSheets,
} from "@/lib/sheets-submit";

export function PrivacyDeletionForm() {
  const [referenceCode, setReferenceCode] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setError(null);

    try {
      const reqCode = generateClientRefCode("DEL");
      await submitLeadDirectToGoogleSheets({
        kind: "privacy_request",
        referenceCode: reqCode,
        fullName: "Privacy Deletion Request",
        phone: phoneOrEmail.includes("@") ? "" : phoneOrEmail,
        email: phoneOrEmail.includes("@") ? phoneOrEmail : "",
        notes: `Requested deletion for Ref: ${referenceCode}`,
        source: "privacy-page",
      });
      setStatus(
        `Deletion request logged (${reqCode}) for reference ${referenceCode}. Our studio team will confirm completion via ${phoneOrEmail}.`
      );
      setReferenceCode("");
      setPhoneOrEmail("");
    } catch {
      setError("Unable to submit deletion request right now.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#D4C6B2] bg-[#E7DED0]/50 p-6 space-y-4 mt-6"
    >
      <h2 className="font-editorial text-2xl text-[#252522]">
        Request Personal Data Redaction
      </h2>
      <p className="text-xs text-[#49382D]/90">
        Enter your enquiry reference code and matching phone or email to
        anonymize personal details and revoke marketing consent immediately.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          required
          placeholder="Reference Code (e.g. MLI-26-123456)"
          value={referenceCode}
          onChange={(e) => setReferenceCode(e.target.value)}
          className="bg-[#F7F4EE] border border-[#D4C6B2] px-3 py-2 text-sm"
        />
        <input
          required
          placeholder="Registered Phone or Email"
          value={phoneOrEmail}
          onChange={(e) => setPhoneOrEmail(e.target.value)}
          className="bg-[#F7F4EE] border border-[#D4C6B2] px-3 py-2 text-sm"
        />
      </div>
      {error && <p className="text-xs text-red-800">{error}</p>}
      {status && <p className="text-xs text-[#49382D] font-semibold">{status}</p>}
      <button
        type="submit"
        className="bg-[#49382D] text-[#F7F4EE] px-5 py-2.5 text-xs uppercase tracking-wider hover:bg-[#252522]"
      >
        Submit Deletion Request
      </button>
    </form>
  );
}
