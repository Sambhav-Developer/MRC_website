"use client";

import { useState, useEffect } from "react";
import { Phone, Mail, Menu, X, Clock, ShieldCheck } from "lucide-react";
import { FIRM_INFO } from "@/data/firmData";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Sectors", href: "#sectors" },
  { label: "About", href: "#about" },
  { label: "Partners", href: "#partners" },
  { label: "Experience", href: "#experience" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-forest-dark text-white/85 text-[11px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5 overflow-hidden whitespace-nowrap">
            <a
              href="tel:+917122437395"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-brass shrink-0" />
              <span>{FIRM_INFO.landline}</span>
            </a>
            <a
              href={`mailto:${FIRM_INFO.primaryEmail}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-brass shrink-0" />
              <span>{FIRM_INFO.primaryEmail}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 shrink-0 text-[11px] text-white/75">
            <span className="hidden lg:inline-flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-brass" />
              <span>Est. {FIRM_INFO.establishedYear}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-white/90">
              <ShieldCheck className="w-3 h-3 text-brass" />
              <span>ICAI Reg. No. {FIRM_INFO.icaiRegNo}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-200 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-border-hair shadow-[0_4px_24px_-12px_rgba(15,23,42,0.1)]"
            : "bg-ivory/95 backdrop-blur-sm border-border-hair/80"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 border border-forest/80 bg-white flex items-center justify-center rounded-[2px] shadow-xs group-hover:bg-forest group-hover:border-forest transition-colors">
              <span className="font-editorial text-[15px] font-semibold tracking-wider text-forest group-hover:text-white transition-colors">
                MRC
              </span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-editorial text-[19px] font-medium text-ink tracking-[-0.01em]">
                {FIRM_INFO.displayName}
              </span>
              <span className="text-[9.5px] font-semibold tracking-[0.2em] uppercase text-slate">
                {FIRM_INFO.designation}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-slate hover:text-accent transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center rounded-[4px] bg-forest hover:bg-forest-light text-white text-[13px] font-medium px-4 py-2.5 transition-colors shadow-xs"
            >
              Book a consultation
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-border-hair bg-white text-ink hover:border-forest/40 transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border-hair bg-white px-4 py-4 shadow-lg">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-[4px] text-[14px] font-medium text-ink hover:bg-cream hover:text-forest transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-[4px] bg-forest text-white text-[14px] font-medium px-4 py-2.5"
              >
                Book a consultation
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
