"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, ArrowRight, FileSpreadsheet, Mail } from "lucide-react";
import {
  generateClientRefCode,
  submitLeadDirectToGoogleSheets,
} from "@/lib/sheets-submit";

const TIME_SLOTS = [
  "10:30 AM – 11:30 AM",
  "12:30 PM – 1:30 PM",
  "3:00 PM – 4:00 PM",
  "5:00 PM – 6:00 PM",
];

export function ConsultationForm() {
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [sheetsState, setSheetsState] = useState<{
    status: string;
    firestoreSaved?: boolean;
    sheetsSaved?: boolean;
    prefilledFormUrl?: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    preferredDate: "",
    preferredSlot: TIME_SLOTS[0],
    propertyType: "Luxury Villa / Independent Home",
    location: "",
    notes: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.email.trim() || !form.location.trim()) {
      setError("Please fill all required fields.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const code = generateClientRefCode("CON");
      const res = await submitLeadDirectToGoogleSheets({
        kind: "consultation",
        referenceCode: code,
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        preferredDate: form.preferredDate,
        preferredSlot: form.preferredSlot,
        propertyType: form.propertyType,
        location: form.location.trim(),
        notes: form.notes.trim(),
        source: "contact-consultation",
      });
      setRefCode(code);
      setSheetsState(res);
    } catch {
      setError("Unable to submit booking right now.");
    } finally {
      setSubmitting(false);
    }
  }

  if (refCode) {
    return (
      <div className="bg-[#EDE5D8] border border-[#B49A78] p-8">
        <CheckCircle2 className="w-7 h-7 text-[#49382D]" />
        <h3 className="font-editorial text-3xl text-[#252522] mt-3">
          Consultation Confirmed
        </h3>
        <p className="text-sm text-[#49382D] mt-2">
          Booking reference:{" "}
          <span className="font-semibold bg-[#FAF8F4] px-2 py-0.5 border border-[#D4C6B2]">
            {refCode}
          </span>
        </p>
        <p className="text-xs text-[#49382D]/80 mt-3">
          Your booking details have been captured cleanly—no WhatsApp redirect required.
        </p>
        <div className="mt-4 space-y-2 border-t border-[#D4C6B2] pt-3 text-[11px] text-[#49382D]/90">
          {sheetsState && (
            <p className="flex items-center gap-1.5">
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#49382D] shrink-0" />
              <span>
                Lead Storage (Spark Plan):{" "}
                <strong className="text-[#252522]">
                  {sheetsState.firestoreSaved && sheetsState.sheetsSaved
                    ? "Saved to Firebase Firestore (feray-307c3) and Google Sheets."
                    : sheetsState.firestoreSaved
                      ? "Saved to Firebase Cloud Firestore (feray-307c3)."
                      : sheetsState.sheetsSaved
                        ? "Saved directly to Feray Interiors Google Sheets."
                        : "Reference logged locally (enable Firestore database in feray-307c3 or set NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL for live cloud storage)."}
                </strong>
              </span>
            </p>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {sheetsState?.prefilledFormUrl && (
            <a
              href={sheetsState.prefilledFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#49382D] text-[#49382D] px-4 py-2 text-xs tracking-[0.14em] uppercase hover:bg-[#49382D] hover:text-[#FAF8F4]"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Open Pre-Filled Google Form
            </a>
          )}
          <a
            href={`mailto:studio@ferayinteriors.in?subject=${encodeURIComponent(`Consultation ${refCode} - ${form.fullName}`)}&body=${encodeURIComponent(`Ref: ${refCode}\nName: ${form.fullName}\nPhone: ${form.phone}\nEmail: ${form.email}\nDate: ${form.preferredDate} ${form.preferredSlot}\nLocation: ${form.location}\nProperty: ${form.propertyType}\nNotes: ${form.notes}`)}`}
            className="inline-flex items-center gap-1.5 border border-[#D4C6B2] bg-[#FAF8F4] text-[#252522] px-4 py-2 text-xs tracking-[0.14em] uppercase hover:border-[#49382D]"
          >
            <Mail className="w-3.5 h-3.5" />
            Email Copy to Studio
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FAF8F4] border border-[#D4C6B2] p-7 sm:p-9 space-y-4"
    >
      <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#B49A78] font-semibold">
        <Calendar className="w-4 h-4" />
        Book Private Consultation
      </div>
      <h2 className="font-editorial text-3xl text-[#252522]">
        Schedule Your Architectural Session
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#49382D] mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full bg-[#EDE5D8]/45 border border-[#D4C6B2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B49A78]"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#49382D] mb-1">
            Mobile / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98000 00000"
            className="w-full bg-[#EDE5D8]/45 border border-[#D4C6B2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B49A78]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#49382D] mb-1">
            Email *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@domain.com"
            className="w-full bg-[#EDE5D8]/45 border border-[#D4C6B2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B49A78]"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#49382D] mb-1">
            Property Location *
          </label>
          <input
            type="text"
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="City / Sector"
            className="w-full bg-[#EDE5D8]/45 border border-[#D4C6B2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B49A78]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#49382D] mb-1">
            Preferred Date *
          </label>
          <input
            type="date"
            required
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="w-full bg-[#EDE5D8]/45 border border-[#D4C6B2] px-3 py-2.5 text-sm focus:outline-none focus:border-[#B49A78]"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#49382D] mb-1">
            Time Slot
          </label>
          <select
            value={form.preferredSlot}
            onChange={(e) => setForm({ ...form, preferredSlot: e.target.value })}
            className="w-full bg-[#EDE5D8]/45 border border-[#D4C6B2] px-3 py-2.5 text-sm focus:outline-none focus:border-[#B49A78]"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#49382D] mb-1">
            Property Type
          </label>
          <select
            value={form.propertyType}
            onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
            className="w-full bg-[#EDE5D8]/45 border border-[#D4C6B2] px-3 py-2.5 text-sm focus:outline-none focus:border-[#B49A78]"
          >
            <option>Luxury Villa / Independent Home</option>
            <option>Penthouse / Residence</option>
            <option>Commercial / Hospitality</option>
            <option>Full Renovation</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-wider text-[#49382D] mb-1">
          Scope & Notes
        </label>
        <textarea
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Share floor plan readiness, target handover month, or preferred material styles..."
          className="w-full bg-[#EDE5D8]/45 border border-[#D4C6B2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B49A78]"
        />
      </div>

      <p className="text-[11px] text-[#49382D]/80">
        Your request saves automatically to Feray Interiors cloud lead storage (Firebase Spark Firestore / Google Sheets)—no WhatsApp redirect required.
      </p>

      {error && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#252522] text-[#FAF8F4] px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#49382D] disabled:opacity-60 transition-colors"
      >
        {submitting ? "Scheduling..." : "Confirm Consultation Request"}
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
