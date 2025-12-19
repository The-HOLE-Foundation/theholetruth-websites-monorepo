import { InputHTMLAttributes, ReactNode, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

/**
 * Input variant styles using CVA
 */
const inputVariants = cva(
  "w-full bg-transparent rounded-md transition outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "px-3 py-2 text-sm",
        md: "px-5 py-2.5 text-base",
        lg: "px-6 py-3 text-lg",
      },
      state: {
        default:
          "border border-brand-gray/30 text-gray-900 focus:border-brand-martinique focus:ring-2 focus:ring-brand-martinique/20",
        error:
          "border border-brand-error text-gray-900 focus:border-brand-error focus:ring-2 focus:ring-brand-error/20",
        success:
          "border border-brand-success text-gray-900 focus:border-brand-success focus:ring-2 focus:ring-brand-success/20",
        disabled: "border border-brand-gray/20 bg-gray-100",
      },
    },
    defaultVariants: {
      size: "md",
      state: "default",
    },
  }
);

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  leftAddon?: string;
  rightAddon?: string;
}

/**
 * Input Component
 *
 * A flexible input field component with HOLE Foundation styling.
 * Supports labels, errors, hints, icons, and addons.
 *
 * @example
 * ```tsx
 * <Input
 *   label="Email"
 *   type="email"
 *   placeholder="your@email.com"
 *   error="Invalid email"
 *   leftIcon={<Mail className="h-5 w-5" />}
 * />
 *
 * <Input
 *   label="Amount"
 *   type="number"
 *   leftAddon="USD"
 *   placeholder="100.00"
 * />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      leftAddon,
      rightAddon,
      className,
      size,
      state,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputState = disabled
      ? "disabled"
      : error
      ? "error"
      : state || "default";

    return (
      <div className="w-full">
        {/* Label */}
        {label && (
          <label className="mb-2 block text-base font-medium text-brand-martinique">
            {label}
          </label>
        )}

        {/* Input Container */}
        <div className="relative flex items-center">
          {/* Left Addon */}
          {leftAddon && (
            <span className="h-full rounded-l-md border border-r-0 border-brand-gray/30 bg-gray-100 px-4 py-2.5 text-base text-brand-gray">
              {leftAddon}
            </span>
          )}

          {/* Left Icon */}
          {leftIcon && !leftAddon && (
            <span className="absolute left-4 text-brand-gray">{leftIcon}</span>
          )}

          {/* Input */}
          <input
            ref={ref}
            className={cn(
              inputVariants({ size, state: inputState }),
              {
                "pl-12": leftIcon && !leftAddon,
                "pr-12": rightIcon && !rightAddon,
                "rounded-l-none": leftAddon,
                "rounded-r-none": rightAddon,
              },
              className
            )}
            disabled={disabled}
            {...props}
          />

          {/* Right Icon */}
          {rightIcon && !rightAddon && (
            <span className="absolute right-4 text-brand-gray">
              {rightIcon}
            </span>
          )}

          {/* Right Addon */}
          {rightAddon && (
            <span className="h-full rounded-r-md border border-l-0 border-brand-gray/30 bg-gray-100 px-4 py-2.5 text-base text-brand-gray">
              {rightAddon}
            </span>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <p className="mt-2 text-sm text-brand-error flex items-center gap-1">
            <svg
              className="h-4 w-4"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5ZM10 5.83333C10.4602 5.83333 10.8333 6.20643 10.8333 6.66667V10C10.8333 10.4602 10.4602 10.8333 10 10.8333C9.53976 10.8333 9.16667 10.4602 9.16667 10V6.66667C9.16667 6.20643 9.53976 5.83333 10 5.83333ZM10 12.5C9.53976 12.5 9.16667 12.8731 9.16667 13.3333C9.16667 13.7936 9.53976 14.1667 10 14.1667H10.0083C10.4686 14.1667 10.8417 13.7936 10.8417 13.3333C10.8417 12.8731 10.4686 12.5 10.0083 12.5H10Z"
              />
            </svg>
            {error}
          </p>
        )}

        {/* Hint Message */}
        {hint && !error && (
          <p className="mt-2 text-sm text-brand-gray">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
