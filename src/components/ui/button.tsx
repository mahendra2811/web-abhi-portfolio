"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue/50 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-neon-blue to-neon-purple text-dark shadow-lg hover:shadow-neon-blue/30 hover:scale-105 active:scale-95",
        outline:
          "border border-neon-blue/40 text-neon-blue bg-transparent hover:bg-neon-blue/10 hover:border-neon-blue/70 hover:shadow-[0_0_16px_rgba(0,212,255,0.2)]",
        ghost:
          "text-text-secondary hover:text-text-primary hover:bg-white/5",
        destructive:
          "bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30",
        link:
          "text-neon-blue underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm:      "h-9 px-4 text-xs",
        lg:      "h-13 px-8 text-base",
        icon:    "h-10 w-10",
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
