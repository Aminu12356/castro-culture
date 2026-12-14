"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, Scissors, ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { buildProductWhatsAppUrl, formatNaira } from "@/lib/whatsapp";
import { ProductImage } from "@/components/ui/product-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const defaultSize = product.sizes[0] ?? "Standard";
  const whatsappUrl = buildProductWhatsAppUrl({
    name: product.name,
    size: defaultSize,
    price: product.price,
    isNativeWear: product.isNativeWear,
  });

  return (
    <article className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#242424] bg-[#121212] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF4D00]/70 hover:shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-[3/4] w-full shrink-0 overflow-hidden border-b border-[#222222] bg-[#101010]"
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          category={product.category}
          styleTag={product.styleTag}
          patternVariant={product.patternVariant}
          isNativeWear={product.isNativeWear}
          className="h-full w-full"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0A0A]/80 to-transparent" />
        <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-wrap gap-1.5 pr-3">
          {product.featured && (
            <Badge className="shadow-md">Featured</Badge>
          )}
          {product.isNativeWear && (
            <Badge
              variant="secondary"
              className="border-[#FF4D00]/40 bg-[#0A0A0A]/90"
            >
              {product.styleTag}
            </Badge>
          )}
        </div>
      </Link>

      <div className="flex flex-1 min-w-0 flex-col justify-between p-4 sm:p-5">
        <div className="min-w-0 space-y-2.5">
          <div className="flex items-start justify-between gap-2.5">
            <Link
              href={`/shop/${product.slug}`}
              className="min-w-0 flex-1 break-words font-display text-lg uppercase leading-tight tracking-wide text-[#F5F1E8] transition-colors group-hover:text-[#FF4D00] sm:text-xl"
            >
              {product.name}
            </Link>
            <span className="shrink-0 whitespace-nowrap font-semibold text-[#F5F1E8]">
              {formatNaira(product.price)}
            </span>
          </div>

          <p className="line-clamp-2 text-xs leading-relaxed text-[#A8A297]">
            {product.description}
          </p>

          <p className="text-[11px] font-medium text-[#CFC9BE]">
            {product.fabric} • {product.colors[0]}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {product.sizes.map((size) => (
              <span
                key={size}
                className="rounded border border-[#2A2A2A] bg-[#0B0B0B] px-2 py-0.5 text-[10px] font-medium uppercase text-[#CFC9BE]"
              >
                {size}
              </span>
            ))}
          </div>

          {product.isNativeWear && (
            <p className="flex items-start gap-1.5 rounded-md border border-[#FF4D00]/30 bg-[#FF4D00]/10 px-2.5 py-2 text-[11px] font-medium leading-snug text-[#F5F1E8]">
              <Scissors className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF4D00]" />
              <span className="min-w-0 break-words">
                {siteConfig.business.nativeCustomNote}
              </span>
            </p>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-2 border-t border-[#1F1F1F] pt-3.5">
          <Button
            asChild
            size="sm"
            className="w-full min-w-0 whitespace-normal text-center"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`order-whatsapp-${product.slug}`}
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>Order on WhatsApp</span>
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="w-full min-w-0 whitespace-normal text-center"
          >
            <Link href={`/shop/${product.slug}`}>
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
