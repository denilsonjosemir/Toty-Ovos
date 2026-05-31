import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Toty Ovos buttons use 10px radius (rounded-btn) — never pill.
// Press feedback = scale(0.97); primary hover darkens + scales up.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-btn font-body text-sm font-semibold transition-all duration-base ease-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yolk focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-yolk text-charcoal hover:bg-yolk-dark hover:scale-[1.02]",
        secondary:
          "border-[1.5px] border-terra bg-transparent text-terra hover:bg-terra hover:text-white",
        ghost: "bg-transparent text-charcoal hover:bg-charcoal/[0.08]",
        whatsapp: "bg-whatsapp text-white hover:brightness-95",
        dark: "bg-charcoal text-cream hover:bg-charcoal-deep",
        link: "text-terra underline-offset-4 hover:underline rounded-none",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-6 text-sm",
        lg: "h-[52px] px-8 text-[15px]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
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
