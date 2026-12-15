"use client";

import { useState } from "react";
import { ReviewItem, siteData } from "@/data/site";

function ReviewCard({
  review,
  isDuplicate = false,
}: {
  review: ReviewItem;
  isDuplicate?: boolean;
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className={`shrink-0 w-[280px] sm:w-[320px] px-2.5 ${
        isDuplicate ? "review-duplicate" : ""
      }`}
      aria-hidden={isDuplicate}
    >
      <button
        type="button"
        onClick={() => setIsFlipped((prev) => !prev)}
        data-flipped={isFlipped}
        aria-pressed={isFlipped}
        tabIndex={isDuplicate ? -1 : 0}
        className="flip-card flip-perspective w-full h-[215px] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2540] rounded-2xl"
      >
        <div className="flip-inner rounded-2xl">
          {/* Front */}
          <div className="flip-face flip-face-front absolute inset-0 rounded-2xl border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded-md bg-[#FEF2F2] border border-[#FEE2E2] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                  {review.tag}
                </span>
                <span className="text-[11px] text-[#4B5563]">
                  {siteData.reviews.hoverHint}
                </span>
              </div>
              <p className="mt-3 text-sm text-[#1F2937] leading-relaxed line-clamp-4">
                {review.quote}
              </p>
            </div>
            <div className="pt-2 border-t border-[#F4F6F8]">
              <p className="text-sm font-bold text-[#0F2540] truncate">
                {review.author}
              </p>
              <p className="text-xs text-[#4B5563] truncate">
                {review.organisation}
              </p>
            </div>
          </div>

          {/* Back */}
          <div className="flip-face flip-face-back absolute inset-0 rounded-2xl border border-[#1B3A66] bg-[#0F2540] text-white p-5 flex flex-col justify-between">
            <span className="inline-block w-fit rounded-md bg-white/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#EF4444]">
              {review.tag}
            </span>
            <p className="text-sm text-[#EEF2F8] leading-relaxed">
              {review.backDetail}
            </p>
            <p className="text-xs text-[#D9E2EF] truncate">
              {review.author} — {review.organisation}
            </p>
          </div>
        </div>
      </button>
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-white py-12 sm:py-16 border-t border-[#E5E7EB] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-[#0F2540]">
            {siteData.reviews.heading}
          </h2>
          <p className="mt-2 text-base text-[#4B5563]">
            {siteData.reviews.subheading}
          </p>
        </div>
      </div>

      <div className="review-marquee mt-8 w-full overflow-hidden">
        <div className="review-track py-2">
          {siteData.reviews.items.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
          {siteData.reviews.items.map((review) => (
            <ReviewCard
              key={`${review.id}-dup`}
              review={review}
              isDuplicate
            />
          ))}
        </div>
      </div>
    </section>
  );
}
