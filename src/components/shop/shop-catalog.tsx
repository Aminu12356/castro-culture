"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal, Scissors } from "lucide-react";
import {
  CATEGORIES,
  products,
  type ProductCategory,
} from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { ProductCard } from "@/components/shop/product-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type FilterOption = "All" | ProductCategory;
type SortOption = "featured" | "price-asc" | "price-desc";

const FILTER_OPTIONS: FilterOption[] = ["All", ...CATEGORIES];

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlCategory = searchParams.get("category");

  const selectedCategory: FilterOption =
    urlCategory && FILTER_OPTIONS.includes(urlCategory as FilterOption)
      ? (urlCategory as FilterOption)
      : "All";

  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const handleCategoryChange = (cat: FilterOption) => {
    if (cat === "All") {
      router.replace("/shop", { scroll: false });
    } else {
      router.replace(`/shop?category=${encodeURIComponent(cat)}`, {
        scroll: false,
      });
    }
  };

  const filteredProducts = useMemo(() => {
    const base =
      selectedCategory === "All"
        ? [...products]
        : products.filter((p) => p.category === selectedCategory);

    if (sortBy === "price-asc") {
      return base.sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return base.sort((a, b) => b.price - a.price);
    }
    return base.sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [selectedCategory, sortBy]);

  return (
    <div className="w-full min-w-0 space-y-8">
      {/* Controls Bar */}
      <div className="flex w-full min-w-0 flex-col gap-4 rounded-xl border border-[#242424] bg-[#111111] p-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex min-w-0 flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => handleCategoryChange(category)}
                className={cn(
                  "rounded-md px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer",
                  active
                    ? "bg-[#FF4D00] text-[#0A0A0A] shadow-sm"
                    : "border border-[#2A2A2A] bg-[#0B0B0B] text-[#CFC9BE] hover:border-[#FF4D00]/60 hover:text-[#F5F1E8]"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Sort & Count */}
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:justify-end">
          <span className="shrink-0 text-xs font-medium uppercase tracking-wider text-[#A8A297]">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "Piece" : "Pieces"}
          </span>

          <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#FF4D00]" />
            <Select
              value={sortBy}
              onValueChange={(value) => setSortBy(value as SortOption)}
            >
              <SelectTrigger
                className="w-full min-w-[155px] sm:w-[195px]"
                aria-label="Sort products by price"
                data-testid="sort-select"
              >
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Sort: Featured</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Custom tailoring note banner when viewing All or Native Wears */}
      {(selectedCategory === "All" || selectedCategory === "Native Wears") && (
        <div className="flex w-full min-w-0 flex-col items-start justify-between gap-3 rounded-xl border border-[#FF4D00]/30 bg-[#FF4D00]/10 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <div className="flex min-w-0 items-start gap-3 sm:items-center">
            <Scissors className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4D00] sm:mt-0" />
            <p className="min-w-0 break-words text-sm text-[#F5F1E8]">
              <strong>Native Wears Notice:</strong>{" "}
              {siteConfig.business.nativeCustomNote} — Senator, Agbada,
              Kaftan, Ankara, Aso-oke & Buba and Sokoto.
            </p>
          </div>
          <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-[#FF4D00]">
            WhatsApp: {siteConfig.whatsapp.displayNumber}
          </span>
        </div>
      )}

      {/* Product Grid */}
      <div
        data-testid="shop-product-grid"
        className="grid w-full min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
