import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Shop Streetwear & Native Wears",
  description: `Browse all 16 pieces from ${siteConfig.name} — urban Nigerian Tees, Hoodies, Joggers, Caps, and bespoke men's Native Wears. Order directly on WhatsApp with nationwide delivery.`,
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-10 space-y-3 border-b border-[#222222] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">
          Castro Culture Collection
        </p>
        <h1 className="font-display text-4xl uppercase tracking-wide text-[#F5F1E8] sm:text-6xl">
          Shop the Catalog
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#A8A297] sm:text-base">
          8 heavyweight streetwear essentials and 8 tailored men&apos;s native
          wears. No checkout friction—pick your piece and order straight on
          WhatsApp ({siteConfig.whatsapp.displayNumber}).
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-[420px] animate-pulse rounded-xl border border-[#222222] bg-[#121212]"
              />
            ))}
          </div>
        }
      >
        <ShopCatalog />
      </Suspense>
    </div>
  );
}
