import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Clock,
  MessageCircle,
  ArrowUpRight,
  Scissors,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/contact/contact-form";
import { PoliciesAndSizing } from "@/components/info/policies-and-sizing";

export const metadata: Metadata = {
  title: "Contact, Size Guide & Policies",
  description: `Contact ${siteConfig.name} in Lagos & Abuja (Open 24 hours). Order via WhatsApp (${siteConfig.whatsapp.displayNumber}), check our size guide, nationwide delivery info, and return policy.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="mb-12 space-y-3 border-b border-[#222222] pb-8">
        <Badge variant="accentOutline">24/7 Concierge & Fitting Desk</Badge>
        <h1 className="font-display text-4xl uppercase tracking-wide text-[#F5F1E8] sm:text-6xl">
          Contact Castro Culture
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#A8A297] sm:text-base">
          Have a question about sizing, nationwide delivery, or custom Native
          Wear tailoring? Reach us directly on WhatsApp—our Lagos and Abuja
          teams are open 24 hours.
        </p>
      </div>

      {/* Contact Details + WhatsApp Form */}
      <div className="mb-16 grid gap-8 lg:grid-cols-12">
        {/* Left: Business Details */}
        <div className="space-y-5 lg:col-span-5">
          <Card className="border-[#242424] bg-[#111111]">
            <CardContent className="space-y-5 p-6">
              <h2 className="font-display text-2xl uppercase tracking-wide text-[#F5F1E8]">
                Business Info
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4D00]" />
                  <div>
                    <p className="font-semibold text-[#F5F1E8]">Locations</p>
                    <p className="text-[#A8A297]">
                      {siteConfig.business.locations}
                    </p>
                    <p className="mt-1 text-xs text-[#7D776E]">
                      {siteConfig.business.hubs.join(" • ")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4D00]" />
                  <div>
                    <p className="font-semibold text-[#F5F1E8]">Hours</p>
                    <p className="text-[#A8A297]">{siteConfig.business.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4D00]" />
                  <div>
                    <p className="font-semibold text-[#F5F1E8]">
                      WhatsApp Direct
                    </p>
                    <a
                      href={buildGeneralWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="contact-whatsapp-number-link"
                      className="text-base font-semibold text-[#FF4D00] hover:underline"
                    >
                      {siteConfig.whatsapp.displayNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Scissors className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4D00]" />
                  <div>
                    <p className="font-semibold text-[#F5F1E8]">
                      Bespoke Native Tailoring
                    </p>
                    <p className="text-[#A8A297]">
                      {siteConfig.business.nativeCustomNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#222222] pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A8A297]">
                  Follow Castro Culture
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={siteConfig.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#2B2B2B] bg-[#0B0B0B] px-3.5 py-2 text-xs font-semibold text-[#F5F1E8] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
                  >
                    <span>TikTok</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={siteConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#2B2B2B] bg-[#0B0B0B] px-3.5 py-2 text-xs font-semibold text-[#F5F1E8] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href={siteConfig.socials.instagram}
                    className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-[#333333] bg-[#0B0B0B] px-3.5 py-2 text-xs font-medium text-[#A8A297] transition-colors hover:border-[#FF4D00]/60 hover:text-[#F5F1E8]"
                  >
                    <span>{siteConfig.socials.instagramLabel}</span>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: WhatsApp Form */}
        <div className="lg:col-span-7">
          <Card className="border-[#242424] bg-[#111111]">
            <CardContent className="p-6 sm:p-8">
              <div className="mb-6 space-y-1.5">
                <h2 className="font-display text-2xl uppercase tracking-wide text-[#F5F1E8] sm:text-3xl">
                  Message Us on WhatsApp
                </h2>
                <p className="text-sm text-[#A8A297]">
                  Fill in your request below and we&apos;ll pre-format your
                  WhatsApp message to {siteConfig.whatsapp.displayNumber}.
                </p>
              </div>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Size Guide, Delivery Info, and Return/Exchange Policy */}
      <PoliciesAndSizing />
    </div>
  );
}
