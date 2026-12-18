import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#252522] text-[#EDE5D8] border-t border-[#49382D]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <p className="text-xs tracking-[0.25em] uppercase text-[#B49A78]">
            Feray Interiors
          </p>
          <h3 className="font-editorial text-3xl text-[#FAF8F4] mt-2">
            Where Every Space Finds Its Light.
          </h3>
          <p className="text-sm text-[#D4C6B2]/85 mt-3 max-w-md leading-relaxed">
            Warm architectural luxury spanning turnkey residential villas,
            bespoke kitchens, custom millwork, and circadian lighting systems.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#E7DED0]">
            <a href="tel:+918618369768" className="hover:text-[#B49A78]">
              +91 86183 69768
            </a>
            <a href="mailto:studio@ferayinteriors.in" className="hover:text-[#B49A78]">
              studio@ferayinteriors.in
            </a>
            <a href="mailto:contact@ferayinteriors.in" className="hover:text-[#B49A78]">
              contact@ferayinteriors.in
            </a>
          </div>
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#B49A78] mt-3">
            Studios: Bangalore · Tirupati · Chennai
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#E7DED0]">
            <a
              href="https://www.instagram.com/ferayinteriors?avpt=NTN1d3J3NTh1bHBx"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Feray Interiors on Instagram"
              className="inline-flex items-center gap-1.5 border border-[#49382D] px-2.5 py-1.5 hover:border-[#B49A78] hover:text-[#B49A78] transition-colors"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
              Instagram
            </a>
            <a
              href="https://www.facebook.com/FerayInteriors"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Feray Interiors on Facebook"
              className="inline-flex items-center gap-1.5 border border-[#49382D] px-2.5 py-1.5 hover:border-[#B49A78] hover:text-[#B49A78] transition-colors"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              Facebook
            </a>
            <a
              href="https://www.youtube.com/@ferayinteriors"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Feray Interiors on YouTube"
              className="inline-flex items-center gap-1.5 border border-[#49382D] px-2.5 py-1.5 hover:border-[#B49A78] hover:text-[#B49A78] transition-colors"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              YouTube
            </a>
            <a
              href="https://www.linkedin.com/company/ferayinteriors/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Feray Interiors on LinkedIn"
              className="inline-flex items-center gap-1.5 border border-[#49382D] px-2.5 py-1.5 hover:border-[#B49A78] hover:text-[#B49A78] transition-colors"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              LinkedIn
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#B49A78] mb-4">
            Explore
          </p>
          <ul className="space-y-2 text-sm text-[#D4C6B2]">
            <li>
              <Link href="/" className="hover:text-[#FAF8F4]">
                Interactive 3D Villa
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#FAF8F4]">
                About & Philosophy
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-[#FAF8F4]">
                Services & Craft
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-[#FAF8F4]">
                Portfolio Showcase
              </Link>
            </li>
            <li>
              <Link href="/collections" className="hover:text-[#FAF8F4]">
                Design Collections
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#B49A78] mb-4">
            Studio & Legal
          </p>
          <ul className="space-y-2 text-sm text-[#D4C6B2]">
            <li>
              <Link href="/team" className="hover:text-[#FAF8F4]">
                Our Team
              </Link>
            </li>
            <li>
              <Link href="/testimonials" className="hover:text-[#FAF8F4]">
                Client Experience
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#FAF8F4]">
                Contact & Booking
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-[#FAF8F4]">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-[#FAF8F4]">
                Terms & Enquiries
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#49382D]/60 py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#D4C6B2]/70">
        <span>© {new Date().getFullYear()} Feray Interiors · ferayinteriors.in</span>
        <span>Blueprint v1.0 · Warm Architectural Luxury</span>
      </div>
    </footer>
  );
}
