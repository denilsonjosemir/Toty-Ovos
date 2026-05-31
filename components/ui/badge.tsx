import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Badges/chips use 6px radius (rounded-sm in this config).
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm font-body font-extrabold uppercase tracking-wide",
  {
    variants: {
      variant: {
        branco: "bg-yolk-light text-charcoal",
        vermelho: "bg-terra-light text-terra",
        caipira: "bg-olive-light text-olive-dark",
        granel: "bg-charcoal/[0.08] text-charcoal",
        olive: "bg-olive-light text-olive-dark",
        terra: "bg-terra text-offwhite",
        warning: "bg-caution-light text-caution-darker",
        outline: "border border-charcoal/15 text-charcoal/55",
      },
      size: {
        sm: "px-1.5 py-0.5 text-[9px]",
        md: "px-2.5 py-1 text-[10px]",
      },
    },
    defaultVariants: {
      variant: "branco",
      size: "md",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
