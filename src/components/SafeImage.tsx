"use client";

import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  expectedSize: string;
  className?: string;
  containerClassName?: string;
}

function getFileName(path: string): string {
  const parts = path.split("/");
  return parts[parts.length - 1] || path;
}

export function SafeImage({
  src,
  alt,
  expectedSize,
  className = "w-full h-full object-cover",
  containerClassName = "",
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const isMissing = !src || failedSrc === src;

  if (isMissing) {
    return (
      <div
        role="img"
        aria-label={`${alt} (missing image: ${getFileName(src)})`}
        className={`flex flex-col items-center justify-center text-center p-4 bg-[#EEF2F8] border-2 border-dashed border-[#D9E2EF] text-[#0F2540] ${containerClassName}`}
      >
        <span className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
          Missing Image
        </span>
        <span className="mt-1.5 text-sm font-semibold break-all">
          {getFileName(src)}
        </span>
        <span className="mt-1 text-xs text-[#4B5563]">{expectedSize}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
