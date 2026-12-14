"use client";

import React, { useEffect, useRef, useState } from "react";
import { Shirt } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/data/products";

interface ProductImageProps {
  src: string;
  alt: string;
  category: ProductCategory;
  styleTag?: string;
  patternVariant?: "grid" | "adire" | "chevron" | "monogram" | "stripe";
  isNativeWear?: boolean;
  className?: string;
  priority?: boolean;
}

export function ProductImage({
  src,
  alt,
  category,
  styleTag,
  className,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setHasError(true);
    }
  }, [src]);

  if (!hasError && src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden bg-[#121212] select-none",
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          className={cn(
            "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105",
            src.includes("flatlay") ? "object-center" : "object-top"
          )}
        />
      </div>
    );
  }

  // Fallback garment placeholder if an image ever fails to load (never uses CC logo)
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#191919] via-[#111111] to-[#0A0A0A] p-6 text-center",
        className
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FF4D00]/40 bg-[#0A0A0A]/80 text-[#FF4D00]">
        <Shirt className="h-7 w-7" />
      </div>
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF4D00]">
          {styleTag || category}
        </p>
        <p className="max-w-[200px] text-xs font-medium text-[#F5F1E8]/80">
          {alt}
        </p>
      </div>
    </div>
  );
}
