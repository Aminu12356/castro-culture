import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Scissors,
  Sparkles,
  MapPin,
  ShieldCheck,
  MessageCircle,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { ProductCard } from "@/components/shop/product-card";
import { ProductImage } from "@/components/ui/product-image";
import {
  CATEGORIES,
  getFeaturedProducts,
  getNativeWearProducts,
  products,
  type ProductCategory,
} from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline} | Streetwear & Native Wears`,
  description:
    "Shop Castro Culture: bold urban Nigerian streetwear (Tees, Hoodies, Joggers, Caps) and tailored men's native wears (Senator, Agbada, Kaftan, Ankara, Aso-oke). Lagos & Abuja with nationwide delivery.",
};

const CATEGORY_DETAILS: Record<
  ProductCategory,
  { subtitle: string; countLabel: string; accent: string }
> = {
  Tees: {
    subtitle: "300GSM boxy & graphic silhouettes",
    countLabel: "2 Drops",
    accent: "from-[#1B1B1B] to-[#0D0D0D]",
  },
  Hoodies: {
    subtitle: "480GSM loopback French terry layers",
    countLabel: "2 Drops",
    accent: "from-[#1A1512] to-[#0D0D0D]",
  },
  Joggers: {
    subtitle: "Utility cargo & tailored tapered cuts",
    countLabel: "2 Drops",
    accent: "from-[#15181B] to-[#0D0D0D]",
  },
  Caps: {
    subtitle: "Monogram truckers & washed dad caps",
    countLabel: "2 Drops",
    accent: "from-[#191614] to-[#0D0D0D]",
  },
  "Native Wears": {
    subtitle: "Senator, Agbada, Kaftan, Aso-oke & Ankara",
    countLabel: "8 Tailored Sets",
    accent: "from-[#22120B] to-[#0D0D0D]",
  },
};

const LOOKBOOK_FRAMES = [
  {
    title: "Eko Concrete Uniform",
    caption: "Lagos Concrete Tee + Urban Overshirt Layering",
    category: "Tees" as ProductCategory,
    pattern: "grid" as const,
    image: "/images/streetwear-overshirts.jpg",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Minimalist Kaftan Edit",
    caption: "Clean Mandarin-Collar Kaftan Silhouettes",
    category: "Native Wears" as ProductCategory,
    pattern: "chevron" as const,
    image: "/images/lookbook-green-kaftan.jpg",
    span: "md:col-span-1",
  },
  {
    title: "Ceremonial Authority",
    caption: "Embroidered Agbada & Hand-Woven Fila Caps",
    category: "Native Wears" as ProductCategory,
    pattern: "adire" as const,
    image: "/images/lookbook-agbada-group.jpg",
    span: "md:col-span-1",
  },
  {
    title: "Heritage Collection",
    caption: "Tailored Native Wear Capsule & Signature Embroidery",
    category: "Native Wears" as ProductCategory,
    pattern: "monogram" as const,
    image: "/images/native-flatlay-collection.jpg",
    span: "md:col-span-2",
  },
];

const TESTIMONIALS = [
  {
    name: "Chidi Okafor",
    city: "Lekki, Lagos",
    item: "Royal Senator Two-Piece",
    quote:
      "The cashmere wool drape and orange chest piping got compliments all night at my brother's wedding. Ordering on WhatsApp took two minutes and rider delivered same day.",
  },
  {
    name: "Ibrahim Musa",
    city: "Wuse II, Abuja",
    item: "Abuja Dusk Boxy Hoodie",
    quote:
      "Heavyweight fabric that actually feels luxury. Most local brands cut corners on fleece, but Castro Culture holds its boxy shape wash after wash.",
  },
  {
    name: "Tunde Adebayo",
    city: "Ikeja, Lagos",
    item: "Imperial Zaria Agbada Set",
    quote:
      "Sent my custom measurements via WhatsApp and the fit landed spot-on on the first try. Pure heritage energy without looking dated.",
  },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const nativePreview = getNativeWearProducts().slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* 1. FULL-SCREEN HERO */}
      <section className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden border-b border-[#202020] bg-[#0A0A0A] bg-urban-grid">
        {/* Ambient Accent Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-96 w-96 rounded-full bg-[#FF4D00]/15 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-[#F5F1E8]/6 blur-[130px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="space-y-7 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <Badge variant="accentOutline" className="px-3 py-1">
                Drop 01 • Lagos & Abuja
              </Badge>
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#A8A297]">
                {siteConfig.business.hours} • Nationwide Delivery
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-5xl uppercase leading-[0.95] tracking-tight text-[#F5F1E8] sm:text-7xl lg:text-[5.5rem]">
                Street Code.
                <br />
                <span className="text-[#FF4D00]">Native Soul.</span>
              </h1>
              <p className="font-display text-xl uppercase tracking-[0.22em] text-[#F5F1E8]/80 sm:text-2xl">
                {siteConfig.tagline}
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#A8A297] sm:text-lg">
              Bold urban Nigerian menswear built for two worlds—300GSM concrete
              streetwear and sharply tailored Senator, Agbada, Kaftan, and
              Aso-oke ensembles.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild size="lg" className="px-8 text-base">
                <Link href="/shop" data-testid="hero-shop-drop-btn">
                  <span>Shop the Drop</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/shop?category=Native%20Wears">
                  <Scissors className="h-4 w-4 text-[#FF4D00]" />
                  <span>Explore Native Wears</span>
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-[#222222] pt-6 sm:max-w-lg">
              <div>
                <p className="font-display text-2xl text-[#F5F1E8] sm:text-3xl">
                  16
                </p>
                <p className="text-xs uppercase tracking-wider text-[#A8A297]">
                  Curated Pieces
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#FF4D00] sm:text-3xl">
                  24/7
                </p>
                <p className="text-xs uppercase tracking-wider text-[#A8A297]">
                  WhatsApp Concierge
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#F5F1E8] sm:text-3xl">
                  36+FCT
                </p>
                <p className="text-xs uppercase tracking-wider text-[#A8A297]">
                  Nationwide Shipping
                </p>
              </div>
            </div>
          </div>

          {/* Hero Editorial Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href={`/shop/${products[0].slug}`}
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#121212] transition-transform duration-300 hover:-translate-y-1 hover:border-[#FF4D00]"
                >
                  <ProductImage
                    src={products[0].image}
                    alt={products[0].name}
                    category={products[0].category}
                    styleTag={products[0].styleTag}
                    patternVariant={products[0].patternVariant}
                    className="h-full w-full"
                  />
                </Link>
                <Link
                  href={`/shop/${products[9].slug}`}
                  className="group relative mt-6 aspect-[3/4] overflow-hidden rounded-xl border border-[#FF4D00]/40 bg-[#121212] transition-transform duration-300 hover:-translate-y-1 hover:border-[#FF4D00]"
                >
                  <ProductImage
                    src={products[9].image}
                    alt={products[9].name}
                    category={products[9].category}
                    styleTag={products[9].styleTag}
                    patternVariant={products[9].patternVariant}
                    isNativeWear
                    className="h-full w-full"
                  />
                </Link>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-lg border border-[#242424] bg-[#121212]/90 px-4 py-3 backdrop-blur">
                <div className="flex items-center gap-2 text-xs text-[#CFC9BE]">
                  <MapPin className="h-4 w-4 text-[#FF4D00]" />
                  <span>{siteConfig.business.locations}</span>
                </div>
                <Link
                  href="/shop"
                  className="text-xs font-semibold uppercase tracking-wider text-[#FF4D00] hover:underline"
                >
                  View All →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED DROP */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">
                Season 01 Highlights
              </p>
              <h2 className="mt-1 font-display text-4xl uppercase tracking-wide text-[#F5F1E8] sm:text-5xl">
                Featured Drop
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/shop">
                <span>Browse All 16 Pieces</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid w-full min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* 3. CATEGORY TILES */}
      <section className="border-y border-[#202020] bg-[#0D0D0D] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">
                  Curated Uniforms
                </p>
                <h2 className="mt-1 font-display text-4xl uppercase tracking-wide text-[#F5F1E8] sm:text-5xl">
                  Shop by Category
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#A8A297]">
                From heavyweight urban essentials to ceremonial Nigerian menswear
                tailored to your exact frame.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {CATEGORIES.map((category) => {
                const detail = CATEGORY_DETAILS[category];
                const isNative = category === "Native Wears";
                return (
                  <Link
                    key={category}
                    href={`/shop?category=${encodeURIComponent(category)}`}
                    data-testid={`category-tile-${category.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-xl border p-5 transition-all duration-300 hover:-translate-y-1 ${
                      isNative
                        ? "border-[#FF4D00]/50 bg-gradient-to-br hover:border-[#FF4D00]"
                        : "border-[#252525] bg-gradient-to-br hover:border-[#FF4D00]/70"
                    } ${detail.accent}`}
                  >
                    <div className="flex items-center justify-between">
                      <Badge variant={isNative ? "default" : "secondary"}>
                        {detail.countLabel}
                      </Badge>
                      <ArrowUpRight className="h-4 w-4 text-[#A8A297] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF4D00]" />
                    </div>

                    <div className="mt-8">
                      <h3 className="font-display text-2xl uppercase tracking-wide text-[#F5F1E8] group-hover:text-[#FF4D00] transition-colors">
                        {category}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A8A297]">
                        {detail.subtitle}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. DEDICATED NATIVE WEARS SECTION */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-[#FF4D00]/10 blur-[120px]"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <Badge variant="accentOutline">
                  <Scissors className="mr-1.5 h-3 w-3" />
                  Bespoke & Ready-to-Wear
                </Badge>
                <h2 className="font-display text-4xl uppercase leading-none tracking-wide text-[#F5F1E8] sm:text-5xl">
                  The Native Wears House
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-[#A8A297] sm:text-base">
                  Senator two-pieces, ceremonial Zaria Agbada sets, minimalist
                  Kaftans, contemporary Ankara cuts, hand-loomed Aso-oke tunics,
                  and classic Buba & Sokoto. Every Native Wear piece includes
                  our bespoke fitting guarantee.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
                <div className="rounded-lg border border-[#FF4D00]/35 bg-[#FF4D00]/10 px-4 py-3 text-xs font-medium text-[#F5F1E8]">
                  <span className="font-semibold text-[#FF4D00]">Note:</span>{" "}
                  {siteConfig.business.nativeCustomNote}
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href="/shop?category=Native%20Wears">
                      <span>View All 8 Native Wears</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <a
                      href={buildGeneralWhatsAppUrl(
                        "Hello Castro Culture, I would like to discuss custom tailoring for a Native Wear outfit."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4 text-[#FF4D00]" />
                      <span>Book Custom Tailoring</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid w-full min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {nativePreview.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. LOOKBOOK GALLERY */}
      <section className="border-y border-[#202020] bg-[#0D0D0D] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">
                  Editorial Archive
                </p>
                <h2 className="mt-1 font-display text-4xl uppercase tracking-wide text-[#F5F1E8] sm:text-5xl">
                  The Lookbook
                </h2>
              </div>
              <p className="text-sm text-[#A8A297]">
                Lagos asphalt meets Abuja ceremonial minimalism.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2">
              {LOOKBOOK_FRAMES.map((frame) => (
                <Link
                  key={frame.title}
                  href={`/shop?category=${encodeURIComponent(frame.category)}`}
                  className={`group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-xl border border-[#262626] bg-[#121212] transition-all duration-300 hover:border-[#FF4D00]/70 ${frame.span}`}
                >
                  <div className="absolute inset-0">
                    <ProductImage
                      src={frame.image}
                      alt={frame.title}
                      category={frame.category}
                      styleTag="Lookbook"
                      patternVariant={frame.pattern}
                      isNativeWear={frame.category === "Native Wears"}
                      className="h-full w-full opacity-85"
                    />
                  </div>
                  <div className="relative z-20 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF4D00]">
                      {frame.category}
                    </p>
                    <h3 className="mt-1 font-display text-2xl uppercase tracking-wide text-[#F5F1E8]">
                      {frame.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#CFC9BE]">
                      {frame.caption}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. SHORT BRAND STORY */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="grid items-center gap-10 rounded-2xl border border-[#242424] bg-[#111111] p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">
                <Sparkles className="h-4 w-4" />
                <span>Our Story</span>
              </div>
              <h2 className="font-display text-4xl uppercase leading-[1.02] tracking-wide text-[#F5F1E8] sm:text-5xl">
                Built Between Lagos Hustle & Abuja Craft.
              </h2>
              <p className="text-sm leading-relaxed text-[#A8A297] sm:text-base">
                Castro Culture was born to bridge a gap Nigerian men know well:
                why choose between expressive streetwear energy and the sharp,
                regal presence of native tailoring? From 300GSM street tees to
                hand-embroidered Agbada and Senator cuts, every stitch carries
                confidence—24 hours a day, delivered nationwide.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="secondary">
                  <Link href="/about">
                    <span>Read Our Full Story</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/contact">
                    <span>Visit Sizing & Contact</span>
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-5">
                <ShieldCheck className="h-6 w-6 text-[#FF4D00]" />
                <h3 className="mt-3 font-display text-xl uppercase text-[#F5F1E8]">
                  Heavyweight Fabrics
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A8A297]">
                  300–480GSM combed cottons alongside Italian cashmere-blend
                  suiting, Shadda, and hand-loomed Aso-oke.
                </p>
              </div>
              <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-5">
                <Scissors className="h-6 w-6 text-[#FF4D00]" />
                <h3 className="mt-3 font-display text-xl uppercase text-[#F5F1E8]">
                  Bespoke Tailoring
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A8A297]">
                  Need exact sleeve, chest, or trouser measurements? Send your
                  fit specs directly on WhatsApp.
                </p>
              </div>
              <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-5 sm:col-span-2">
                <MapPin className="h-6 w-6 text-[#FF4D00]" />
                <h3 className="mt-3 font-display text-xl uppercase text-[#F5F1E8]">
                  {siteConfig.business.locations}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A8A297]">
                  {siteConfig.business.deliverySummary} {siteConfig.business.hours}.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="border-t border-[#202020] bg-[#0D0D0D] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">
                Worn Across Nigeria
              </p>
              <h2 className="mt-1 font-display text-4xl uppercase tracking-wide text-[#F5F1E8] sm:text-5xl">
                Client Voices
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <Card
                  key={t.name}
                  className="border-[#242424] bg-[#121212] transition-colors hover:border-[#FF4D00]/40"
                >
                  <CardContent className="flex h-full flex-col justify-between p-6">
                    <div>
                      <Quote className="h-6 w-6 text-[#FF4D00]" />
                      <p className="mt-4 text-sm leading-relaxed text-[#D8D2C7]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#222222] pt-4">
                      <p className="font-semibold text-[#F5F1E8]">{t.name}</p>
                      <p className="text-xs text-[#A8A297]">
                        {t.city} • {t.item}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
