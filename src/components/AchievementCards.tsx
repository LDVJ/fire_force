"use client";

import { useState } from "react";
import { siteData } from "@/data/site";

export function AchievementCards() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  function toggleCard(id: string) {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section
      aria-label={siteData.achievements.ariaLabel}
      className="bg-[#F4F6F8] border-b border-[#E5E7EB] py-8 sm:py-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {siteData.achievements.items.map((item) => {
            const isFlipped = Boolean(flippedIds[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCard(item.id)}
                data-flipped={isFlipped}
                aria-pressed={isFlipped}
                aria-label={`${item.label}: ${item.value}. ${item.backDetail}`}
                className="flip-card flip-perspective w-full h-[138px] sm:h-[150px] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2540] rounded-xl"
              >
                <div className="flip-inner rounded-xl">
                  {/* Front */}
                  <div className="flip-face flip-face-front absolute inset-0 rounded-xl border border-[#E5E7EB] bg-white p-4 sm:p-5 flex flex-col justify-between shadow-xs">
                    <span className="font-heading text-3xl sm:text-4xl font-bold text-[#B91C1C]">
                      {item.value}
                    </span>
                    <div>
                      <p className="font-heading text-base sm:text-lg font-semibold uppercase tracking-wide text-[#0F2540]">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#4B5563]">
                        {siteData.achievements.flipHint}
                      </p>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="flip-face flip-face-back absolute inset-0 rounded-xl border border-[#1B3A66] bg-[#0F2540] text-white p-4 sm:p-5 flex flex-col justify-between shadow-sm">
                    <span className="font-heading text-sm uppercase tracking-wider text-[#EF4444] font-semibold">
                      {item.label}
                    </span>
                    <p className="text-xs sm:text-sm text-[#EEF2F8] leading-snug">
                      {item.backDetail}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
