import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "classified";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-mono font-semibold uppercase tracking-wider transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary:
        "bg-brand-orange text-white hover:bg-brand-orange/90 border border-brand-orange",
      secondary:
        "bg-democracy-700 text-white hover:bg-democracy-600 border border-democracy-600",
      outline:
        "bg-transparent text-brand-orange border border-brand-orange hover:bg-brand-orange hover:text-white",
      ghost:
        "bg-transparent text-brand-gray hover:bg-white/10 border border-transparent",
      classified:
        "bg-brand-dark text-brand-orange border-2 border-dashed border-brand-orange hover:bg-brand-orange/10",
    };

    const sizes = {
      sm: "px-4 py-2 text-xs",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
