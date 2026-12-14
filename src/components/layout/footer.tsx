import React from "react";
import Link from "next/link";
import { MapPin, Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import { CastroLogo } from "@/components/brand/castro-logo";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/data/siteConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-[#222222] bg-[#070707] text-[#F5F1E8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <CastroLogo />
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">
              {siteConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#A8A297]">
              Bold urban Nigerian fashion uniting heavyweight streetwear cuts
              with bespoke men&apos;s native craftsmanship.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-lg uppercase tracking-wider text-[#F5F1E8]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A8A297]">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#FF4D00]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="transition-colors hover:text-[#FF4D00]"
                >
                  Shop All Pieces
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Native%20Wears"
                  className="transition-colors hover:text-[#FF4D00]"
                >
                  Native Wears
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#FF4D00]"
                >
                  About Castro Culture
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#FF4D00]"
                >
                  Contact & Custom Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-display text-lg uppercase tracking-wider text-[#F5F1E8]">
              Sizing & Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A8A297]">
              <li>
                <Link
                  href="/contact#size-guide"
                  className="transition-colors hover:text-[#FF4D00]"
                >
                  Size Guide (Streetwear & Native)
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#delivery-info"
                  className="transition-colors hover:text-[#FF4D00]"
                >
                  Nationwide Delivery Info
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#return-policy"
                  className="transition-colors hover:text-[#FF4D00]"
                >
                  Return & Exchange Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Tees"
                  className="transition-colors hover:text-[#FF4D00]"
                >
                  Tees, Hoodies, Joggers & Caps
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Info & Socials */}
          <div>
            <h3 className="font-display text-lg uppercase tracking-wider text-[#F5F1E8]">
              Connect & Dispatch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A8A297]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                <span>{siteConfig.business.locations}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                <span>{siteConfig.business.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#F5F1E8] transition-colors hover:text-[#FF4D00]"
                >
                  WhatsApp: {siteConfig.whatsapp.displayNumber}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={siteConfig.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#2B2B2B] bg-[#141414] px-3 py-1.5 text-xs font-semibold text-[#F5F1E8] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
              >
                <span>TikTok</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#2B2B2B] bg-[#141414] px-3 py-1.5 text-xs font-semibold text-[#F5F1E8] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <Link
                href={siteConfig.socials.instagram}
                title="Instagram link coming soon"
                className="inline-flex items-center gap-1 rounded-md border border-dashed border-[#333333] bg-[#111111] px-3 py-1.5 text-xs font-medium text-[#A8A297] transition-colors hover:border-[#FF4D00]/60 hover:text-[#F5F1E8]"
              >
                <span>{siteConfig.socials.instagramLabel}</span>
              </Link>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-[#1F1F1F]" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-[#7D776E] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.2em] text-[#A8A297]">
            Lagos • Abuja • Nationwide • {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
