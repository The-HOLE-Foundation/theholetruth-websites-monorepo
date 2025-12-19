import { ButtonHTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

/**
 * Button variant styles using CVA (Class Variance Authority)
 * Customized with HOLE Foundation brand colors
 */
const buttonVariants = cva(
  // Base styles applied to all buttons
  "inline-flex items-center justify-center text-center font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      variant: {
        solid: "",
        outline: "bg-transparent border-2",
        ghost: "bg-transparent hover:bg-opacity-10",
        link: "bg-transparent underline-offset-4 hover:underline",
      },
      color: {
        martinique: "",
        dark: "",
        orange: "",
        gray: "",
        success: "",
        warning: "",
        error: "",
        info: "",
      },
      size: {
        xs: "text-xs px-3 py-1.5 rounded",
        sm: "text-sm px-4 py-2 rounded-md",
        md: "text-base px-6 py-3 rounded-md",
        lg: "text-lg px-8 py-4 rounded-lg",
        xl: "text-xl px-10 py-5 rounded-lg",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
      rounded: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
    },
    compoundVariants: [
      // Martinique (Primary Brand) Solid
      {
        variant: "solid",
        color: "martinique",
        className:
          "bg-brand-martinique text-white border-brand-martinique hover:bg-opacity-90 focus:ring-brand-martinique active:bg-opacity-80",
      },
      // Martinique Outline
      {
        variant: "outline",
        color: "martinique",
        className:
          "text-brand-martinique border-brand-martinique hover:bg-brand-martinique hover:text-white focus:ring-brand-martinique",
      },
      // Martinique Ghost
      {
        variant: "ghost",
        color: "martinique",
        className:
          "text-brand-martinique hover:bg-brand-martinique focus:ring-brand-martinique",
      },
      // Dark Solid
      {
        variant: "solid",
        color: "dark",
        className:
          "bg-brand-dark text-white border-brand-dark hover:bg-opacity-90 focus:ring-brand-dark active:bg-opacity-80",
      },
      // Dark Outline
      {
        variant: "outline",
        color: "dark",
        className:
          "text-brand-dark border-brand-dark hover:bg-brand-dark hover:text-white focus:ring-brand-dark",
      },
      // Orange (Accent) Solid
      {
        variant: "solid",
        color: "orange",
        className:
          "bg-brand-orange text-white border-brand-orange hover:bg-opacity-90 focus:ring-brand-orange active:bg-opacity-80",
      },
      // Orange Outline
      {
        variant: "outline",
        color: "orange",
        className:
          "text-brand-orange border-brand-orange hover:bg-brand-orange hover:text-white focus:ring-brand-orange",
      },
      // Orange Ghost
      {
        variant: "ghost",
        color: "orange",
        className:
          "text-brand-orange hover:bg-brand-orange focus:ring-brand-orange",
      },
      // Gray Solid
      {
        variant: "solid",
        color: "gray",
        className:
          "bg-brand-gray text-white border-brand-gray hover:bg-opacity-90 focus:ring-brand-gray active:bg-opacity-80",
      },
      // Gray Outline
      {
        variant: "outline",
        color: "gray",
        className:
          "text-brand-gray border-brand-gray hover:bg-brand-gray hover:text-white focus:ring-brand-gray",
      },
      // Success Solid
      {
        variant: "solid",
        color: "success",
        className:
          "bg-brand-success text-white border-brand-success hover:bg-opacity-90 focus:ring-brand-success active:bg-opacity-80",
      },
      // Success Outline
      {
        variant: "outline",
        color: "success",
        className:
          "text-brand-success border-brand-success hover:bg-brand-success hover:text-white focus:ring-brand-success",
      },
      // Warning Solid
      {
        variant: "solid",
        color: "warning",
        className:
          "bg-brand-warning text-white border-brand-warning hover:bg-opacity-90 focus:ring-brand-warning active:bg-opacity-80",
      },
      // Warning Outline
      {
        variant: "outline",
        color: "warning",
        className:
          "text-brand-warning border-brand-warning hover:bg-brand-warning hover:text-white focus:ring-brand-warning",
      },
      // Error Solid
      {
        variant: "solid",
        color: "error",
        className:
          "bg-brand-error text-white border-brand-error hover:bg-opacity-90 focus:ring-brand-error active:bg-opacity-80",
      },
      // Error Outline
      {
        variant: "outline",
        color: "error",
        className:
          "text-brand-error border-brand-error hover:bg-brand-error hover:text-white focus:ring-brand-error",
      },
      // Info Solid
      {
        variant: "solid",
        color: "info",
        className:
          "bg-brand-info text-white border-brand-info hover:bg-opacity-90 focus:ring-brand-info active:bg-opacity-80",
      },
      // Info Outline
      {
        variant: "outline",
        color: "info",
        className:
          "text-brand-info border-brand-info hover:bg-brand-info hover:text-white focus:ring-brand-info",
      },
    ],
    defaultVariants: {
      variant: "solid",
      color: "martinique",
      size: "md",
      fullWidth: false,
      rounded: "md",
    },
  }
);

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

/**
 * Button Component
 *
 * A versatile button component with multiple variants, colors, and sizes.
 * Styled with HOLE Foundation brand colors.
 *
 * @example
 * ```tsx
 * <Button color="martinique" variant="solid" size="md">
 *   Click Me
 * </Button>
 *
 * <Button color="orange" variant="outline" size="lg" leftIcon={<Icon />}>
 *   With Icon
 * </Button>
 * ```
 */
export const Button = ({
  children,
  className,
  variant,
  color,
  size,
  fullWidth,
  rounded,
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={cn(
        buttonVariants({ variant, color, size, fullWidth, rounded }),
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-3 h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
      {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  );
};
