"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, ArrowUpRight } from "lucide-react";
import { CastroLogo } from "@/components/brand/castro-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/data/siteConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#222222] bg-[#0A0A0A]/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group min-w-0 shrink focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] rounded-md"
          aria-label="Castro Culture Home"
        >
          <CastroLogo />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-xs font-semibold uppercase tracking-[0.2em] transition-colors",
                  isActive
                    ? "text-[#FF4D00]"
                    : "text-[#F5F1E8]/80 hover:text-[#F5F1E8]"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-[#FF4D00]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="outline" size="sm">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4D00]" />
              <span>{siteConfig.whatsapp.displayNumber}</span>
            </a>
          </Button>
          <Button asChild size="sm">
            <Link href="/shop">
              <span>Shop the Drop</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <Button asChild size="sm" className="h-9 px-3 text-xs">
            <Link href="/shop">Shop</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                data-testid="mobile-menu-trigger"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col justify-between">
              <div>
                <SheetHeader className="border-b border-[#242424] pb-4">
                  <SheetTitle className="sr-only">
                    Castro Culture Navigation
                  </SheetTitle>
                  <CastroLogo />
                  <p className="pt-1 text-xs uppercase tracking-[0.22em] text-[#A8A297]">
                    {siteConfig.tagline}
                  </p>
                </SheetHeader>

                <nav
                  aria-label="Mobile Navigation"
                  className="mt-6 flex flex-col gap-2"
                >
                  {NAV_LINKS.map((link) => {
                    const isActive =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition-colors",
                          isActive
                            ? "border-[#FF4D00]/50 bg-[#FF4D00]/10 text-[#FF4D00]"
                            : "border-transparent text-[#F5F1E8] hover:border-[#2A2A2A] hover:bg-[#161616]"
                        )}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4 opacity-60" />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[#242424] pt-5">
                <p className="text-xs text-[#A8A297]">
                  {siteConfig.business.locations} • {siteConfig.business.hours}
                </p>
                <Button asChild className="w-full" size="lg">
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Order via WhatsApp ({siteConfig.whatsapp.displayNumber})</span>
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
