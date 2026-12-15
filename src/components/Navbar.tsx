"use client";

import { useState } from "react";
import { siteData, buildPhoneHref } from "@/data/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const phoneHref = buildPhoneHref(siteData.business.phone);

  return (
    <header className="sticky top-0 z-40 bg-[#050B14]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="flex items-center justify-between gap-3 rounded-full border border-white/15 bg-[#0A1930]/75 px-3 sm:px-4 py-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          {/* Left: Brand mark + name */}
          <a
            href="#"
            className="flex items-center gap-2.5 min-w-0 min-h-[44px] py-1 px-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <span
              className="w-2.5 h-2.5 rounded-full bg-[#EF4444] shadow-[0_0_10px_#EF4444] shrink-0"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="block text-sm sm:text-base font-bold text-white leading-tight truncate">
                {siteData.business.companyName}
              </span>
              <span className="block text-[11px] text-[#94A3B8] leading-tight truncate">
                {siteData.business.shortTagline} • {siteData.business.city}
              </span>
            </span>
          </a>

          {/* Center: Reference-style pill nav tabs (keeping our tabs) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-0.5 rounded-full border border-white/10 bg-white/5 px-1.5 py-1"
          >
            {siteData.nav.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 min-h-[38px] inline-flex items-center text-xs lg:text-sm font-medium text-[#CBD5E1] hover:text-white hover:bg-white/10 rounded-full transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Reference pill button shape with our Book Survey CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#site-survey"
              className="px-5 py-2 min-h-[44px] inline-flex items-center justify-center rounded-full text-xs lg:text-sm font-semibold text-white btn-primary-gradient shadow-sm whitespace-nowrap border border-white/15"
            >
              {siteData.nav.surveyCta}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              menuOpen
                ? siteData.nav.menuCloseLabel
                : siteData.nav.menuOpenLabel
            }
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 shrink-0 cursor-pointer"
          >
            {menuOpen ? (
              <CloseIcon className="w-5 h-5" />
            ) : (
              <MenuIcon className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="md:hidden mt-2.5 rounded-2xl border border-white/15 bg-[#0A1930]/95 backdrop-blur-md p-3 space-y-1 shadow-xl"
          >
            {siteData.nav.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center px-4 min-h-[44px] rounded-full text-sm font-medium text-[#E2E8F0] hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={phoneHref}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full border border-white/15 bg-white/10 text-sm font-semibold text-white hover:bg-white/15"
              >
                <PhoneIcon className="w-4 h-4 shrink-0" />
                <span>{siteData.nav.callCta}</span>
              </a>
              <a
                href="#site-survey"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center min-h-[44px] px-4 rounded-full text-sm font-semibold text-white btn-primary-gradient"
              >
                {siteData.hero.primaryCta}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
