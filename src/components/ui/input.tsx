import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-md border border-[#2B2B2B] bg-[#0F0F0F] px-3.5 py-2 text-sm text-[#F5F1E8] placeholder:text-[#7A746B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:border-[#FF4D00] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
