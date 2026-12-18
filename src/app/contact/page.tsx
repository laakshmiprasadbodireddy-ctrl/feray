import React from "react";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { prisma } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ConsultationForm } from "@/components/ConsultationForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact & Book Consultation",
  description:
    "Schedule an interior architecture consultation, send a project brief, or connect with Feray Interiors via WhatsApp.",
};

export default async function ContactPage() {
  const settingsRows = await prisma.siteSetting.findMany();
  const settings = Object.fromEntries(
    settingsRows.map((s) => [s.key, s.value])
  );

  const whatsappNum = (settings.whatsapp || "+918618369768").replace(
    /[^0-9]/g,
    ""
  );
  const phoneDisplay = settings.phone || "+91 86183 69768";
  const primaryEmail = settings.email || "contact@ferayinteriors.in";
  const studioEmail = settings.studio_email || "studio@ferayinteriors.in";

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs tracking-[0.25em] uppercase text-[#B49A78] font-semibold">
          07 · The Terrace & Garden · Contact
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] mt-2">
          Begin Your Interior Project
        </h1>
        <p className="text-base text-[#49382D]/85 mt-3 max-w-2xl">
          Book a one-on-one studio or virtual consultation to review floor
          plans, natural material samples, and project execution scope.
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#252522] text-[#FAF8F4] p-8 space-y-5">
              <p className="text-xs tracking-[0.22em] uppercase text-[#B49A78]">
                Direct Studio Desk
              </p>
              <div className="space-y-4 text-sm text-[#D4C6B2]">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B49A78] shrink-0 mt-1" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[#B49A78]">
                      Mobile / WhatsApp
                    </span>
                    <a
                      href={`tel:+${whatsappNum}`}
                      className="hover:text-[#FAF8F4] underline-offset-4 hover:underline"
                    >
                      {phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B49A78] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <span className="block text-[11px] uppercase tracking-wider text-[#B49A78]">
                      Email
                    </span>
                    <a
                      href={`mailto:${studioEmail}`}
                      className="block hover:text-[#FAF8F4] underline-offset-4 hover:underline"
                    >
                      {studioEmail}
                    </a>
                    {primaryEmail.toLowerCase() !== studioEmail.toLowerCase() && (
                      <a
                        href={`mailto:${primaryEmail}`}
                        className="block hover:text-[#FAF8F4] underline-offset-4 hover:underline"
                      >
                        {primaryEmail}
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B49A78] shrink-0 mt-1" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[#B49A78]">
                      Studio Locations
                    </span>
                    <span className="block">
                      {settings.address || "Bangalore · Tirupati · Chennai"}
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {["Bangalore", "Tirupati", "Chennai"].map((city) => (
                        <span
                          key={city}
                          className="border border-[#B49A78]/45 px-2 py-0.5 text-[10px] tracking-[0.14em] uppercase text-[#FAF8F4]"
                        >
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B49A78] shrink-0 mt-1" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[#B49A78]">
                      Consultation Hours
                    </span>
                    <span>{settings.hours}</span>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${whatsappNum}?text=${encodeURIComponent(
                  "Hello Feray Interiors, I would like to discuss an interior design project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-[#B49A78] text-[#1D1C19] py-3 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#EDE5D8] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Connect on WhatsApp
              </a>

              <div className="pt-4 border-t border-[#49382D]">
                <span className="block text-[11px] uppercase tracking-wider text-[#B49A78] mb-2.5">
                  Official Social Channels
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href="https://www.instagram.com/ferayinteriors?avpt=NTN1d3J3NTh1bHBx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#49382D] px-3 py-2 text-[#E7DED0] hover:border-[#B49A78] hover:text-[#FAF8F4] text-center transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.facebook.com/FerayInteriors"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#49382D] px-3 py-2 text-[#E7DED0] hover:border-[#B49A78] hover:text-[#FAF8F4] text-center transition-colors"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.youtube.com/@ferayinteriors"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#49382D] px-3 py-2 text-[#E7DED0] hover:border-[#B49A78] hover:text-[#FAF8F4] text-center transition-colors"
                  >
                    YouTube
                  </a>
                  <a
                    href="https://www.linkedin.com/company/ferayinteriors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#49382D] px-3 py-2 text-[#E7DED0] hover:border-[#B49A78] hover:text-[#FAF8F4] text-center transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="border border-[#D4C6B2] bg-[#EDE5D8]/50 p-6">
              <p className="text-xs tracking-[0.18em] uppercase text-[#49382D] font-semibold">
                Studio Note
              </p>
              <p className="text-xs text-[#49382D]/85 mt-2 leading-relaxed">
                Contact channels and studio address can be updated anytime via
                the Admin Settings module once verified business details are
                supplied.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
