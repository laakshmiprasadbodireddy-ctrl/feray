import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PrivacyDeletionForm } from "@/components/PrivacyDeletionForm";

export const metadata = {
  title: "Privacy Policy & Data Stewardship",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#252522]">
      <Navbar />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-5">
        <p className="text-xs tracking-[0.22em] uppercase text-[#49382D] font-semibold">
          Legal & Data Stewardship
        </p>
        <h1 className="font-editorial text-[#252522]">
          Privacy Policy & Retention
        </h1>
        <p className="text-sm text-[#49382D]/90 leading-relaxed">
          Feray Interiors separates essential enquiry-response consent
          from optional marketing consent. We collect only the property and
          contact information required to prepare architectural consultations.
        </p>
        <p className="text-sm text-[#49382D]/90 leading-relaxed">
          First-party experience metrics (room visits, hotspot interest) are
          recorded only when analytics consent is granted, without storing raw
          mouse trajectories or precise geolocation. Inactive enquiries are
          retained for 24 months unless earlier deletion is requested below.
        </p>

        <PrivacyDeletionForm />
      </article>
      <Footer />
    </main>
  );
}
