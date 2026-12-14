import { siteConfig } from "@/data/siteConfig";

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function buildGeneralWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Castro Culture, I would like to make an inquiry about your streetwear and native wears.";
  const text = encodeURIComponent(customMessage ?? defaultMsg);
  return `${siteConfig.whatsapp.baseUrl}?text=${text}`;
}

export function buildProductWhatsAppUrl(params: {
  name: string;
  size: string;
  price: number;
  isNativeWear?: boolean;
}): string {
  const formattedPrice = formatNaira(params.price);
  const customNote = params.isNativeWear
    ? " (Please share custom tailoring details if needed.)"
    : "";
  const message = `Hello Castro Culture, I want to order:\n• Product: ${params.name}\n• Size: ${params.size}\n• Price: ${formattedPrice}${customNote}`;
  return `${siteConfig.whatsapp.baseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildContactWhatsAppUrl(params: {
  name: string;
  topic: string;
  location?: string;
  message: string;
}): string {
  const lines = [
    "Hello Castro Culture,",
    `Name: ${params.name}`,
    `Inquiry: ${params.topic}`,
    params.location ? `City/State: ${params.location}` : null,
    `Message: ${params.message}`,
  ].filter(Boolean);

  return `${siteConfig.whatsapp.baseUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}
