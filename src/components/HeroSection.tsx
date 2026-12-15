"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl, siteData } from "@/data/site";
import { WhatsAppIcon } from "./Icons";
import { SafeImage } from "./SafeImage";

const Extinguisher3D = dynamic(
  () => import("./Extinguisher3D").then((mod) => mod.Extinguisher3D),
  { ssr: false }
);

function canUse3D(): boolean {
  if (typeof window === "undefined") return false;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  if (nav.connection?.saveData) {
    return false;
  }
  if (
    typeof nav.hardwareConcurrency === "number" &&
    nav.hardwareConcurrency <= 2
  ) {
    return false;
  }
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    return false;
  }

  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const swapTimerRef = useRef<number | null>(null);

  const [enable3D, setEnable3D] = useState(false);
  const [isSprayed, setIsSprayed] = useState(false);
  const [showSprayedHeadline, setShowSprayedHeadline] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  // Load 3D only after text has mounted on capable devices
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (canUse3D()) {
        setEnable3D(true);
      }
    }, 60);

    return () => {
      window.clearTimeout(timer);
      if (swapTimerRef.current !== null) {
        window.clearTimeout(swapTimerRef.current);
      }
    };
  }, []);

  function handleToggleSpray() {
    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }

    setIsSprayed((prev) => {
      const next = !prev;
      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (next) {
        setBurstKey((k) => k + 1);
        if (reducedMotion) {
          setShowSprayedHeadline(true);
        } else {
          // Wait until dense white spray puff covers the old heading before swapping text
          swapTimerRef.current = window.setTimeout(() => {
            setShowSprayedHeadline(true);
          }, 260);
        }
      } else {
        setShowSprayedHeadline(false);
      }
      return next;
    });
  }

  const headline = showSprayedHeadline
    ? siteData.hero.sprayedHeadline
    : siteData.hero.initialHeadline;

  const { url: heroWhatsAppUrl } = buildWhatsAppUrl(
    siteData.business.whatsappNumber,
    siteData.hero.defaultWhatsAppMessage
  );

  return (
    <section
      ref={heroRef}
      className="hero-gradient text-white relative overflow-hidden"
    >
      {/* Continuous ambient white spray backdrop across hero when active */}
      {isSprayed && (
        <div
          aria-hidden="true"
          className="continuous-spray-mist pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_35%_48%,rgba(255,255,255,0.94)_0%,rgba(241,245,249,0.72)_34%,rgba(226,232,240,0.28)_62%,rgba(10,25,48,0)_88%)]"
        />
      )}

      {/* Full-hero Three.js canvas (renders extinguisher at stageRef & sprays across whole hero) */}
      {enable3D && (
        <Extinguisher3D
          isSprayed={isSprayed}
          heroRef={heroRef}
          stageRef={stageRef}
          headlineRef={headlineRef}
        />
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left: Badge, Two-Line Gradient Headline, Description, Pill Buttons */}
          <div className="lg:col-span-7 relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#0F2540]/80 border border-white/15 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#CBD5E1] backdrop-blur-sm">
              <span
                className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0"
                aria-hidden="true"
              />
              <span>{siteData.hero.eyebrow}</span>
            </p>

            {/* Headline container with spray-cover sweep */}
            <div ref={headlineRef} className="relative mt-5">
              {showSprayedHeadline && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-4 -inset-y-2 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.96)_0%,rgba(241,245,249,0.84)_58%,rgba(255,255,255,0)_100%)] blur-sm"
                />
              )}

              <h1 className="relative font-heading text-5xl sm:text-6xl lg:text-[74px] font-bold uppercase tracking-tight leading-[0.95]">
                <span
                  className={`block ${
                    showSprayedHeadline
                      ? "hero-title-gradient-sprayed-red"
                      : "hero-title-gradient-light"
                  }`}
                >
                  {headline.line1}
                </span>
                <span
                  className={`block mt-1 ${
                    showSprayedHeadline
                      ? "hero-title-gradient-sprayed-navy"
                      : "hero-title-gradient-red"
                  }`}
                >
                  {headline.line2}
                </span>
              </h1>

              {/* Initial spray cloud burst that hides old heading during transition */}
              {burstKey > 0 && isSprayed && (
                <div
                  key={burstKey}
                  aria-hidden="true"
                  className="headline-cover-sweep pointer-events-none absolute -inset-6 z-20 rounded-3xl bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,1)_0%,rgba(248,250,252,0.98)_52%,rgba(255,255,255,0)_88%)] blur-md"
                />
              )}
            </div>

            <p
              className={`mt-5 text-base sm:text-lg leading-relaxed max-w-xl transition-colors duration-300 ${
                showSprayedHeadline
                  ? "text-[#0F2540] font-medium bg-white/75 rounded-xl px-3.5 py-2 backdrop-blur-xs inline-block"
                  : "text-[#CBD5E1]"
              }`}
            >
              {siteData.hero.subheadline}
            </p>

            {/* Reference pill button styling, keeping our Book a Site Survey + WhatsApp functions */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href="#site-survey"
                className="min-h-[44px] px-7 py-3 rounded-full inline-flex items-center justify-center text-base font-semibold text-white btn-primary-gradient shadow-[0_8px_24px_rgba(185,28,28,0.35)] border border-white/15"
              >
                {siteData.hero.primaryCta}
              </a>
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-7 py-3 rounded-full inline-flex items-center justify-center gap-2 text-base font-semibold text-white bg-[#0F7A3D] hover:bg-[#0B5C2E] border border-white/15 shadow-sm transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>{siteData.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right (below buttons on phones): Extinguisher interactive stage */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative z-10">
            <div
              ref={stageRef}
              className="relative w-full max-w-[300px] sm:max-w-[340px] h-[290px] sm:h-[340px] lg:h-[380px] flex flex-col items-center justify-end"
            >
              {enable3D ? (
                <button
                  type="button"
                  onClick={handleToggleSpray}
                  aria-pressed={isSprayed}
                  aria-label={
                    isSprayed
                      ? "Click again to reset fire extinguisher spray"
                      : "Tap to spray fire extinguisher"
                  }
                  className="absolute inset-0 w-full h-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                />
              ) : (
                <button
                  type="button"
                  onClick={handleToggleSpray}
                  aria-pressed={isSprayed}
                  className="w-full h-full pb-12 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-2xl"
                >
                  <div className="aspect-[4/5] h-full max-h-[260px] rounded-xl overflow-hidden bg-white border border-white/20 shadow-lg">
                    <SafeImage
                      src={siteData.hero.stillImage.src}
                      alt={siteData.hero.stillImage.alt}
                      expectedSize={siteData.hero.stillImage.expectedSize}
                      className="w-full h-full object-contain"
                      containerClassName="w-full h-full"
                    />
                  </div>
                </button>
              )}

              {/* Bottom-right pill matching reference image */}
              <button
                type="button"
                onClick={handleToggleSpray}
                aria-pressed={isSprayed}
                className="relative z-10 self-end min-h-[44px] px-4 py-2 rounded-full bg-[#0A1930]/85 hover:bg-[#0F2540] border border-white/20 backdrop-blur-md text-xs sm:text-sm font-medium text-white inline-flex items-center gap-2 shadow-lg cursor-pointer transition-colors"
              >
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isSprayed
                      ? "bg-[#EF4444] shadow-[0_0_8px_#EF4444]"
                      : "bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]"
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {isSprayed
                    ? siteData.hero.tapToResetLabel
                    : siteData.hero.tapToSprayLabel}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
