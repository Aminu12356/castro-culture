"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const href = buildGeneralWhatsAppUrl(
    "Hello Castro Culture, I'm browsing your website and would like assistance."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Castro Culture on WhatsApp"
      data-testid="floating-whatsapp-btn"
      className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-[#FF4D00]/50 bg-[#FF4D00] px-4 py-3 text-sm font-semibold text-[#0A0A0A] shadow-[0_10px_35px_rgba(255,77,0,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff621f] hover:shadow-[0_14px_40px_rgba(255,77,0,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
    >
      <MessageCircle className="h-5 w-5 fill-[#0A0A0A]/15 stroke-[2.2]" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
