import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, invalid, ...props }, ref) => {
    return (
      <input
        type={type}
        aria-invalid={invalid || undefined}
        className={cn(
          "flex h-11 w-full rounded-md border-[1.5px] border-charcoal/20 bg-white px-3.5 py-2.5 font-body text-sm text-charcoal transition-colors duration-base ease-brand",
          "placeholder:text-charcoal/30",
          "focus:border-yolk focus:outline-none focus:ring-[3px] focus:ring-yolk/15",
          "disabled:cursor-not-allowed disabled:border-charcoal/10 disabled:bg-charcoal/[0.04] disabled:text-charcoal/40",
          "aria-[invalid=true]:border-danger aria-[invalid=true]:bg-[#FFF7F4]",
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
