import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#FF4D00] text-[#0A0A0A]",
        secondary:
          "border-[#2B2B2B] bg-[#181818] text-[#F5F1E8]",
        outline:
          "border-[#F5F1E8]/25 text-[#F5F1E8]",
        accentOutline:
          "border-[#FF4D00]/50 bg-[#FF4D00]/10 text-[#FF4D00]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
