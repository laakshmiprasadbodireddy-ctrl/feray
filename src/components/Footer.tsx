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
