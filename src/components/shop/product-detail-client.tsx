"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Scissors,
  Truck,
  ShieldCheck,
  Check,
  ArrowLeft,
} from "lucide-react";
import type { Product } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { buildProductWhatsAppUrl, formatNaira } from "@/lib/whatsapp";
import { ProductImage } from "@/components/ui/product-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[0] ?? "Standard"
  );

  const whatsappUrl = buildProductWhatsAppUrl({
    name: product.name,
    size: selectedSize,
    price: product.price,
    isNativeWear: product.isNativeWear,
  });

  return (
    <div className="space-y-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A8A297] transition-colors hover:text-[#FF4D00]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Shop</span>
      </Link>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left: Product Artwork / Image */}
        <div className="min-w-0 lg:col-span-6">
          <div className="group sticky top-24 aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#262626] bg-[#121212]">
            <ProductImage
              src={product.image}
              alt={product.name}
              category={product.category}
              styleTag={product.styleTag}
              patternVariant={product.patternVariant}
              isNativeWear={product.isNativeWear}
              className="h-full w-full"
            />
          </div>
        </div>

        {/* Right: Product Info & WhatsApp Ordering */}
        <div className="space-y-6 lg:col-span-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accentOutline">{product.category}</Badge>
              <Badge variant="secondary">{product.styleTag}</Badge>
              {product.featured && <Badge>Featured Drop</Badge>}
            </div>

            <h1 className="font-display text-4xl uppercase leading-[1.02] tracking-wide text-[#F5F1E8] sm:text-5xl">
              {product.name}
            </h1>

            <p className="font-display text-3xl text-[#FF4D00]">
              {formatNaira(product.price)}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#CFC9BE] sm:text-base">
            {product.description}
          </p>

          {product.isNativeWear && (
            <div
              data-testid="native-custom-tailoring-note"
              className="flex items-start gap-3 rounded-xl border border-[#FF4D00]/45 bg-[#FF4D00]/10 p-4"
            >
              <Scissors className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4D00]" />
              <div>
                <p className="text-sm font-semibold text-[#F5F1E8]">
                  {siteConfig.business.nativeCustomNote}
                </p>
                <p className="mt-1 text-xs text-[#CFC9BE]">
                  Select &ldquo;Custom&rdquo; below or message us your chest,
                  shoulder, sleeve, and trouser measurements after tapping Order
                  on WhatsApp.
                </p>
              </div>
            </div>
          )}

          <Separator />

          {/* Fabric & Colors */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#242424] bg-[#111111] p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8A297]">
                Fabric
              </p>
              <p className="mt-1 text-sm font-medium text-[#F5F1E8]">
                {product.fabric}
              </p>
            </div>
            <div className="rounded-lg border border-[#242424] bg-[#111111] p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8A297]">
                Available Colorways
              </p>
              <p className="mt-1 text-sm font-medium text-[#F5F1E8]">
                {product.colors.join(" • ")}
              </p>
            </div>
          </div>

          {/* Interactive Size Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F1E8]">
                Select Size:{" "}
                <span className="text-[#FF4D00]">{selectedSize}</span>
              </span>
              <Link
                href="/contact#size-guide"
                className="text-xs font-medium text-[#A8A297] underline-offset-4 hover:text-[#FF4D00] hover:underline"
              >
                View Size Guide
              </Link>
            </div>

            <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Choose product size">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    data-testid={`size-option-${size}`}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "inline-flex min-w-[3.25rem] items-center justify-center gap-1.5 rounded-md border px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer",
                      active
                        ? "border-[#FF4D00] bg-[#FF4D00] text-[#0A0A0A] shadow-sm"
                        : "border-[#2B2B2B] bg-[#121212] text-[#F5F1E8] hover:border-[#FF4D00]/60"
                    )}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    <span>{size}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary WhatsApp Order CTA */}
          <div className="space-y-3 pt-2">
            <Button asChild size="lg" className="w-full text-base">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="detail-order-whatsapp-btn"
              >
                <MessageCircle className="h-5 w-5" />
                <span>
                  Order on WhatsApp — Size {selectedSize} (
                  {formatNaira(product.price)})
                </span>
              </a>
            </Button>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A8A297]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-[#FF4D00]" />
                {siteConfig.business.locations}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#FF4D00]" />
                {siteConfig.business.hours}
              </span>
            </div>
          </div>

          {/* Policy & Sizing Accordion */}
          <Accordion type="single" collapsible className="border-t border-[#242424]">
            <AccordionItem value="delivery">
              <AccordionTrigger>Delivery & Dispatch Timeline</AccordionTrigger>
              <AccordionContent>
                {siteConfig.business.deliverySummary} Orders placed via WhatsApp (
                {siteConfig.whatsapp.displayNumber}) are confirmed immediately 24
                hours a day.{" "}
                {product.isNativeWear
                  ? "For custom-tailored Native Wear measurements, allow 4–7 working days."
                  : ""}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns">
              <AccordionTrigger>Return & Exchange Policy</AccordionTrigger>
              <AccordionContent>
                Standard ready-to-wear items qualify for a 7-day size exchange
                if unworn and unwashed with tags intact. Custom-tailored Native
                Wears qualify for complimentary fit adjustments.{" "}
                <Link
                  href="/contact#return-policy"
                  className="text-[#FF4D00] underline"
                >
                  Read full policy
                </Link>
                .
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
