import React from "react";
import { cn } from "@/lib/utils";

interface CastroLogoProps {
  variant?: "full" | "monogram" | "stacked";
  className?: string;
  showBadge?: boolean;
}

/**
 * Inline SVG brand mark for Castro Culture:
 * - Square "CC" monogram badge with blaze-orange accent block
 * - Bold uppercase "CASTRO" wordmark with letter-spaced "CULTURE" beneath
 */
export function CastroLogo({
  variant = "full",
  className,
  showBadge = true,
}: CastroLogoProps) {
  if (variant === "monogram") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        aria-label="Castro Culture CC Monogram"
        className={cn("h-10 w-10 shrink-0", className)}
      >
        <rect width="64" height="64" rx="8" fill="#0A0A0A" />
        <rect
          x="2.5"
          y="2.5"
          width="59"
          height="59"
          rx="6"
          stroke="#F5F1E8"
          strokeWidth="2.5"
        />
        <rect x="47" y="9" width="8" height="8" rx="1.5" fill="#FF4D00" />
        <path
          d="M28.5 23.5C26.5 21.8 24 21 21.2 21C15.5 21 11.5 25.4 11.5 32C11.5 38.6 15.5 43 21.2 43C24.2 43 26.8 42 28.8 40.1L25.6 36.6C24.4 37.7 23 38.3 21.4 38.3C18.3 38.3 16.5 35.8 16.5 32C16.5 28.2 18.3 25.7 21.4 25.7C23 25.7 24.3 26.3 25.4 27.3L28.5 23.5Z"
          fill="#F5F1E8"
        />
        <path
          d="M50.5 23.5C48.5 21.8 46 21 43.2 21C37.5 21 33.5 25.4 33.5 32C33.5 38.6 37.5 43 43.2 43C46.2 43 48.8 42 50.8 40.1L47.6 36.6C46.4 37.7 45 38.3 43.4 38.3C40.3 38.3 38.5 35.8 38.5 32C38.5 28.2 40.3 25.7 43.4 25.7C45 25.7 46.3 26.3 47.4 27.3L50.5 23.5Z"
          fill="#F5F1E8"
        />
      </svg>
    );
  }

  if (variant === "stacked") {
    return (
      <div className={cn("inline-flex flex-col items-center gap-2", className)}>
        {showBadge && <CastroLogo variant="monogram" className="h-11 w-11" />}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 180 54"
          fill="none"
          aria-label="Castro Culture"
          className="h-11 w-auto"
        >
          <text
            x="90"
            y="31"
            textAnchor="middle"
            fill="#F5F1E8"
            fontFamily="var(--font-anton), Impact, sans-serif"
            fontSize="34"
            fontWeight="700"
            letterSpacing="4"
          >
            CASTRO
          </text>
          <text
            x="90"
            y="49"
            textAnchor="middle"
            fill="#FF4D00"
            fontFamily="var(--font-inter), sans-serif"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="7.5"
          >
            CULTURE
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      {showBadge && (
        <CastroLogo
          variant="monogram"
          className="h-9 w-9 sm:h-10 sm:w-10 transition-transform duration-300 group-hover:scale-105"
        />
      )}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 156 46"
        fill="none"
        aria-label="Castro Culture"
        className="h-9 w-auto sm:h-10"
      >
        <text
          x="0"
          y="27"
          fill="#F5F1E8"
          fontFamily="var(--font-anton), Impact, sans-serif"
          fontSize="29"
          fontWeight="700"
          letterSpacing="3"
        >
          CASTRO
        </text>
        <text
          x="1.5"
          y="42"
          fill="#FF4D00"
          fontFamily="var(--font-inter), sans-serif"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="6.5"
        >
          CULTURE
        </text>
      </svg>
    </div>
  );
}
