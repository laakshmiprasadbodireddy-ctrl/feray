import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Studio Admin (Temporarily Paused)",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <Navbar />
      <section className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="text-xs tracking-[0.22em] uppercase text-[#B49A78] font-semibold">
          Feray Interiors
        </p>
        <h1 className="font-editorial text-4xl text-[#252522] mt-2">
          Studio CMS Temporarily On Hold
        </h1>
        <p className="text-sm text-[#49382D]/85 mt-4 leading-relaxed">
          The Admin CMS dashboard and server API routes are currently paused
          while the site runs on static Firebase Spark hosting. All
          consultation bookings and project enquiries submitted through the
          website route directly to Google Sheets.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/"
            className="bg-[#252522] text-[#FAF8F4] px-6 py-3 text-xs tracking-[0.16em] uppercase hover:bg-[#49382D]"
          >
            Back to 3D Villa
          </Link>
          <Link
            href="/contact"
            className="border border-[#B49A78] text-[#49382D] px-6 py-3 text-xs tracking-[0.16em] uppercase hover:bg-[#EDE5D8]"
          >
            Contact Page
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
