import React from "react";
import { getAdminSession } from "@/lib/auth";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Studio CMS & Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <Navbar />
      <AdminDashboardClient initialAuthenticated={Boolean(session)} />
      <Footer />
    </main>
  );
}
