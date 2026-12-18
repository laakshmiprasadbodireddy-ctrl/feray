"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Compass, Bookmark } from "lucide-react";
import { useEnquiryModal } from "./EnquiryContext";
import { useDesignBoard } from "./DesignBoardContext";

const NAV_LINKS = [
  { href: "/", label: "3D Villa" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/collections", label: "Collections" },
  { href: "/team", label: "Team" },
  { href: "/testimonials", label: "Clients" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openEnquiry } = useEnquiryModal();
  const { setBoardOpen, totalSavedCount } = useDesignBoard();

  return (
    <header
      className={`w-full z-40 transition-colors ${
        overlay
          ? "fixed top-0 left-0 bg-gradient-to-b from-[#252522]/90 via-[#252522]/50 to-transparent text-[#F7F4EE]"
          : "sticky top-0 bg-[#F7F4EE]/95 backdrop-blur-md border-b border-[#D4C6B2] text-[#252522]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div
            className={`w-8 h-8 rounded-full border flex items-center justify-center ${
              overlay
                ? "border-[#B49A78]/70 text-[#B49A78]"
                : "border-[#49382D]/35 text-[#49382D]"
            }`}
          >
            <Compass className="w-4 h-4" />
          </div>
          <div className="leading-tight">
            <span className="font-editorial text-lg sm:text-xl tracking-[0.12em] uppercase block">
              Feray Interiors
            </span>
            <span
              className={`text-[10px] tracking-[0.22em] uppercase block ${
                overlay ? "text-[#D4C6B2]" : "text-[#49382D]/80"
              }`}
            >
              Architectural Studio
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-5" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-[0.16em] uppercase whitespace-nowrap transition-colors ${
                  active
                    ? overlay
                      ? "text-[#B49A78] font-semibold"
                      : "text-[#49382D] font-semibold underline underline-offset-4"
                    : overlay
                      ? "text-[#F7F4EE]/85 hover:text-[#B49A78]"
                      : "text-[#252522]/80 hover:text-[#49382D]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setBoardOpen(true)}
            className={`inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase px-3 py-2 border transition-colors whitespace-nowrap ${
              overlay
                ? "border-[#D4C6B2]/35 text-[#F7F4EE] hover:border-[#B49A78]"
                : "border-[#D4C6B2] text-[#49382D] hover:border-[#49382D]"
            }`}
            aria-label="Open saved design board"
          >
            <Bookmark className="w-3.5 h-3.5 text-[#B49A78]" />
            Board ({totalSavedCount})
          </button>

          <Link
            href="/admin"
            className={`text-[11px] tracking-[0.14em] uppercase px-3 py-2 border transition-colors whitespace-nowrap ${
              overlay
                ? "border-[#F7F4EE]/25 text-[#F7F4EE]/80 hover:border-[#B49A78]"
                : "border-[#D4C6B2] text-[#49382D] hover:border-[#49382D]"
            }`}
          >
            CMS
          </Link>

          <button
            type="button"
            onClick={() =>
              openEnquiry({
                roomInterest: "Architectural Consultation",
                source: `header-${pathname}`,
              })
            }
            className="bg-[#49382D] text-[#F7F4EE] px-4 py-2 text-[11px] tracking-[0.16em] uppercase font-medium hover:bg-[#252522] transition-colors whitespace-nowrap"
          >
            Book Consultation
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#252522] text-[#F7F4EE] border-t border-[#49382D] px-6 py-5 space-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-xs tracking-[0.18em] uppercase text-[#E7DED0] hover:text-[#B49A78]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-[#49382D] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setBoardOpen(true);
              }}
              className="w-full border border-[#D4C6B2]/40 text-[#F7F4EE] py-2 text-xs tracking-[0.16em] uppercase"
            >
              My Design Board ({totalSavedCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openEnquiry({ source: "mobile-menu" });
              }}
              className="w-full bg-[#49382D] text-[#F7F4EE] py-2.5 text-xs tracking-[0.16em] uppercase font-semibold"
            >
              Book Consultation
            </button>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center border border-[#49382D] py-2 text-xs tracking-[0.16em] uppercase text-[#D4C6B2]"
            >
              Studio CMS
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
