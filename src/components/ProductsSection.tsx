"use client";

import { useState } from "react";
import {
  buildWhatsAppUrl,
  formatProductPrice,
  ProductItem,
  siteData,
} from "@/data/site";
import { WhatsAppIcon } from "./Icons";
import { SafeImage } from "./SafeImage";

function ProductCard({ product }: { product: ProductItem }) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const hasSizes = product.sizes.length > 0;
  const activeSize = hasSizes ? product.sizes[selectedSizeIndex] : null;
  const activePrice = activeSize ? activeSize.price : product.defaultPrice;
  const priceLabel = formatProductPrice(activePrice);

  const sizeText = activeSize ? ` (${activeSize.label})` : "";
  const message = `Hello ${siteData.business.companyName}, I need a quote for ${product.name}${sizeText}, Quantity: ${quantity}. City: ${siteData.business.city}.`;

  const { url: whatsappUrl } = buildWhatsAppUrl(
    siteData.business.whatsappNumber,
    message
  );

  return (
    <article className="card-lift flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden">
      <div>
        <div className="aspect-[4/5] w-full bg-[#F4F6F8] border-b border-[#E5E7EB] overflow-hidden">
          <SafeImage
            src={product.image}
            alt={product.name}
            expectedSize={product.expectedSize}
            className="w-full h-full object-contain p-2 bg-white"
            containerClassName="w-full h-full"
          />
        </div>

        <div className="p-4 sm:p-5">
          <h3 className="font-heading text-xl font-bold text-[#0F2540] uppercase tracking-wide">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-[#4B5563] leading-snug">
            {product.shortNote}
          </p>

          {hasSizes && (
            <div className="mt-4">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-1.5">
                Select Size
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((size, idx) => {
                  const isActive = idx === selectedSizeIndex;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSizeIndex(idx)}
                      aria-pressed={isActive}
                      className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#0F2540] border-[#0F2540] text-white"
                          : "bg-[#F4F6F8] border-[#E5E7EB] text-[#1F2937] hover:border-[#0F2540]"
                      }`}
                    >
                      {size.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-4 rounded-lg bg-[#F4F6F8] border border-[#E5E7EB] px-3 py-2.5">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
              Price
            </span>
            <span className="text-sm sm:text-base font-bold text-[#0F2540]">
              {priceLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
            {siteData.products.quantityLabel}
          </span>
          <div className="inline-flex items-center rounded-lg border border-[#D9E2EF] bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label={`Decrease ${product.name} quantity`}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-lg font-bold text-[#0F2540] hover:bg-[#EEF2F8] cursor-pointer"
            >
              −
            </button>
            <span
              aria-live="polite"
              className="min-w-[40px] text-center text-sm font-bold text-[#1F2937]"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label={`Increase ${product.name} quantity`}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-lg font-bold text-[#0F2540] hover:bg-[#EEF2F8] cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[44px] px-4 py-2.5 rounded-lg inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#0F7A3D] hover:bg-[#0B5C2E] transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>{siteData.products.quoteButtonLabel}</span>
        </a>
      </div>
    </article>
  );
}

export function ProductsSection() {
  return (
    <section id="products" className="bg-white py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-[#0F2540]">
            {siteData.products.heading}
          </h2>
          <p className="mt-2 text-base text-[#4B5563]">
            {siteData.products.subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteData.products.items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
