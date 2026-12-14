import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#FF4D00] text-[#0A0A0A] hover:bg-[#ff621f] shadow-sm hover:shadow-[0_6px_24px_rgba(255,77,0,0.3)]",
        secondary:
          "bg-[#1B1B1B] text-[#F5F1E8] border border-[#2A2A2A] hover:bg-[#262626] hover:border-[#F5F1E8]/30",
        outline:
          "border border-[#F5F1E8]/25 bg-transparent text-[#F5F1E8] hover:border-[#FF4D00] hover:text-[#FF4D00]",
        ghost:
          "text-[#F5F1E8] hover:bg-[#1B1B1B] hover:text-[#FF4D00]",
        link: "text-[#FF4D00] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 rounded-md px-3.5 text-xs",
        lg: "h-12 rounded-md px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
