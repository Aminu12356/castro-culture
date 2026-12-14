import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Scissors,
  ShieldCheck,
  Sparkles,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";
import { CastroLogo } from "@/components/brand/castro-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/siteConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Castro Culture",
  description: `Discover the story and values behind ${siteConfig.name} — an urban Nigerian fashion house uniting heavyweight streetwear and bespoke men's native wears across Lagos and Abuja.`,
};

const CORE_VALUES = [
  {
    icon: Sparkles,
    title: "Culture Without Compromise",
    description:
      "We refuse to separate street expression from Nigerian heritage. Whether in an oversized concrete tee or a three-piece Zaria Agbada, you wear the culture unapologetically.",
  },
  {
    icon: ShieldCheck,
    title: "Substance Over Hype",
    description:
      "Every piece begins with textile integrity—300GSM to 480GSM cottons, waxed Nigerian Ankara, hand-loomed Aso-oke, and Italian cashmere-blend suiting built to last years.",
  },
  {
    icon: Scissors,
    title: "Tailored Precision",
    description:
      "Ready-to-wear convenience meets bespoke native tailoring. Our cutters in Lagos and Abuja craft Senator, Kaftan, and Buba & Sokoto silhouettes to your exact proportions.",
  },
  {
    icon: Clock,
    title: "Always-On Access",
    description:
      "Fashion moves as fast as our cities. Our WhatsApp concierge operates 24 hours a day for sizing advice, custom measurement intakes, and nationwide dispatch tracking.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      {/* Header */}
      <section className="grid items-center gap-10 border-b border-[#222222] pb-14 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <Badge variant="accentOutline">Our Heritage & Vision</Badge>
          <h1 className="font-display text-5xl uppercase leading-[0.98] tracking-wide text-[#F5F1E8] sm:text-6xl lg:text-7xl">
            Wear the <span className="text-[#FF4D00]">Culture.</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#A8A297] sm:text-lg">
            Castro Culture is an urban Nigerian menswear house rooted in the
            pulse of Lagos and the architectural calm of Abuja. We design for
            men who move effortlessly from creative studios and street corners
            to Friday gatherings and grand ceremonial halls.
          </p>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="flex w-full max-w-sm flex-col items-center justify-center rounded-2xl border border-[#262626] bg-[#111111] p-10 text-center">
            <CastroLogo variant="stacked" />
            <p className="mt-5 text-xs uppercase tracking-[0.24em] text-[#A8A297]">
              Streetwear • Native Wears • Bespoke
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-[#CFC9BE]">
              <MapPin className="h-4 w-4 text-[#FF4D00]" />
              <span>{siteConfig.business.locations}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-14 lg:py-20">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">
                The Story
              </p>
              <h2 className="mt-2 font-display text-4xl uppercase tracking-wide text-[#F5F1E8]">
                Two Worlds, One Identity.
              </h2>
            </div>

            <div className="space-y-5 text-sm leading-relaxed text-[#CFC9BE] sm:text-base lg:col-span-8">
              <p>
                Modern Nigerian men live multi-layered lives. On Tuesday morning
                you might be directing a shoot in Victoria Island in a heavyweight
                boxy tee and cargo joggers; by Friday afternoon or Saturday evening
                in Wuse II, you&apos;re stepping into a crisp Senator two-piece or
                an embroidered Agbada.
              </p>
              <p>
                Castro Culture was founded to unite those two wardrobes under one
                unmistakable standard—obsidian black palettes, bone-white clarity,
                and signature blaze-orange accents paired with disciplined cuts.
                Instead of splitting your style between disconnected vendors,
                Castro Culture delivers both urban streetwear and refined native
                wears crafted with the same obsession over drape, stitch density,
                and presence.
              </p>
              <p>
                Ordering stays human and direct. No impersonal checkout queues—just
                pick your piece, tap WhatsApp, confirm your standard size or send
                bespoke measurements, and let our Lagos and Abuja dispatch teams
                deliver straight to your doorstep anywhere in Nigeria.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="border-t border-[#222222] py-14 lg:py-20">
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">
              What We Stand For
            </p>
            <h2 className="mt-1 font-display text-4xl uppercase tracking-wide text-[#F5F1E8] sm:text-5xl">
              Brand Values
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <Card key={val.title} className="border-[#242424] bg-[#111111]">
                  <CardContent className="space-y-3 p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#FF4D00]/40 bg-[#FF4D00]/10 text-[#FF4D00]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-2xl uppercase tracking-wide text-[#F5F1E8]">
                      {val.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A8A297]">
                      {val.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-2xl border border-[#FF4D00]/35 bg-gradient-to-r from-[#170F0A] via-[#121212] to-[#0E0E0E] p-8 sm:p-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 className="font-display text-3xl uppercase tracking-wide text-[#F5F1E8] sm:text-4xl">
              Ready to Wear the Culture?
            </h2>
            <p className="text-sm text-[#CFC9BE]">
              Explore all 16 drops or chat with our stylists 24/7 on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/shop">
                <span>Shop the Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4 text-[#FF4D00]" />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
