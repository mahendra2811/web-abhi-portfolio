import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200",
  {
    variants: {
      variant: {
        default:  "border-neon-blue/30 bg-neon-blue/10 text-neon-blue",
        purple:   "border-neon-purple/30 bg-neon-purple/10 text-neon-purple",
        cyan:     "border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan",
        pink:     "border-neon-pink/30 bg-neon-pink/10 text-neon-pink",
        green:    "border-neon-green/30 bg-neon-green/10 text-neon-green",
        outline:  "border-border text-text-secondary bg-transparent",
        muted:    "border-transparent bg-white/5 text-text-secondary",
      },
    },
    defaultVariants: { variant: "default" },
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
