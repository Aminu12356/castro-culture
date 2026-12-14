"use client";

import React, { useMemo, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { buildContactWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/siteConfig";

const INQUIRY_TOPICS = [
  "Streetwear Order / Sizing",
  "Native Wear Custom Tailoring",
  "Bulk / Event Agbada & Senator Order",
  "Delivery & Dispatch Tracking",
  "General Brand Inquiry",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const previewUrl = useMemo(
    () =>
      buildContactWhatsAppUrl({
        name: name.trim() || "Customer",
        topic,
        location: location.trim(),
        message: message.trim() || "I would like more information.",
      }),
    [name, topic, location, message]
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please enter your name and message before opening WhatsApp.");
      return;
    }

    setError(null);
    const url = buildContactWhatsAppUrl({
      name: name.trim(),
      topic,
      location: location.trim(),
      message: message.trim(),
    });
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      data-testid="contact-whatsapp-form"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Full Name</Label>
          <Input
            id="contact-name"
            name="name"
            placeholder="e.g. Chinedu Adeyemi"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-location">City / State</Label>
          <Input
            id="contact-location"
            name="location"
            placeholder="e.g. Lekki, Lagos or Wuse II, Abuja"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-topic">Inquiry Type</Label>
        <Select value={topic} onValueChange={setTopic}>
          <SelectTrigger id="contact-topic">
            <SelectValue placeholder="Select an inquiry topic" />
          </SelectTrigger>
          <SelectContent>
            {INQUIRY_TOPICS.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">Message / Measurements / Product</Label>
        <Textarea
          id="contact-message"
          name="message"
          placeholder="Tell us the piece, size, or custom tailoring measurements you need..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300"
        >
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          data-testid="contact-submit-whatsapp"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Send Message on WhatsApp</span>
          <Send className="h-3.5 w-3.5" />
        </Button>

        <a
          href={previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="contact-direct-whatsapp-link"
          className="text-xs font-medium text-[#A8A297] underline-offset-4 hover:text-[#FF4D00] hover:underline"
        >
          Or open WhatsApp directly ({siteConfig.whatsapp.displayNumber})
        </a>
      </div>

      {submittedUrl && (
        <div
          data-testid="contact-submitted-confirmation"
          className="rounded-lg border border-[#FF4D00]/40 bg-[#FF4D00]/10 p-3 text-xs text-[#F5F1E8]"
        >
          WhatsApp chat prepared for{" "}
          <strong>{siteConfig.whatsapp.displayNumber}</strong>. If a new tab
          didn&apos;t open automatically,{" "}
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#FF4D00] underline"
          >
            tap here to continue to WhatsApp
          </a>
          .
        </div>
      )}
    </form>
  );
}
