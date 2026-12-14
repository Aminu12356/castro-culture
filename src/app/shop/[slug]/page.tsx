import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  products,
} from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { formatNaira } from "@/lib/whatsapp";
import { ProductDetailClient } from "@/components/shop/product-detail-client";
import { ProductCard } from "@/components/shop/product-card";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.name} (${formatNaira(product.price)})`,
    description: `${product.name} — ${product.fabric}. ${product.description} Available from ${siteConfig.name} in Lagos & Abuja with nationwide delivery.`,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(
      products.filter(
        (p) => p.id !== product.id && p.category !== product.category
      )
    )
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <ProductDetailClient product={product} />

      <section className="mt-20 border-t border-[#222222] pt-14">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">
            Pair Your Fit
          </p>
          <h2 className="mt-1 font-display text-3xl uppercase tracking-wide text-[#F5F1E8] sm:text-4xl">
            More From Castro Culture
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((related) => (
            <ProductCard key={related.id} product={related} />
          ))}
        </div>
      </section>
    </div>
  );
}
