"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, ArrowRight, MessageCircle, FileSpreadsheet } from "lucide-react";

const TIME_SLOTS = [
  "10:30 AM – 11:30 AM",
  "12:30 PM – 1:30 PM",
  "3:00 PM – 4:00 PM",
  "5:00 PM – 6:00 PM",
];

export function ConsultationForm() {
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [googleFormState, setGoogleFormState] = useState<{
    status: string;
    prefilledUrl?: string;
    error?: string;
  } | null>(null);
  const [shareWhatsapp, setShareWhatsapp] = useState(true);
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
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please verify your booking details.");
        return;
      }
      setRefCode(data.referenceCode);
      setWhatsappUrl(data.whatsappUrl || null);
      setGoogleFormState(data.googleForm || null);
      if (shareWhatsapp && data.whatsappUrl && typeof window !== "undefined") {
        try {
          window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
        } catch {
          // Popup blocked — direct WhatsApp button remains visible below
        }
      }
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
          Our architectural advisory desk will verify your slot and share the
          consultation agenda.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#252522] text-[#FAF8F4] px-5 py-2.5 text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#49382D] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#B49A78]" />
              Share on WhatsApp (+91 86183 69768)
            </a>
          )}
          {googleFormState?.prefilledUrl && (
            <a
              href={googleFormState.prefilledUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#49382D] text-[#49382D] px-4 py-2.5 text-xs tracking-[0.14em] uppercase hover:bg-[#49382D] hover:text-[#FAF8F4] transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Open Google Form Copy
            </a>
          )}
        </div>
        {googleFormState && (
          <p className="text-[11px] text-[#49382D]/85 mt-3">
            Google Forms Sync:{" "}
            <span className="font-semibold">
              {googleFormState.status === "SENT"
                ? "Submitted automatically to Feray Interiors Google Forms."
                : googleFormState.status === "PENDING_CONFIG"
                  ? "Queued in Studio CMS (add Google Form Action URL & entry IDs in CMS Settings to enable live push)."
                  : googleFormState.status}
            </span>
          </p>
        )}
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

      <label className="flex items-start gap-2.5 text-xs text-[#49382D] cursor-pointer">
        <input
          type="checkbox"
          checked={shareWhatsapp}
          onChange={(e) => setShareWhatsapp(e.target.checked)}
          className="mt-0.5 accent-[#49382D]"
        />
        <span>
          Open WhatsApp to send this consultation brief directly to
          Feray Interiors (+91 86183 69768) upon confirmation (also syncs to
          configured Google Forms).
        </span>
      </label>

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
