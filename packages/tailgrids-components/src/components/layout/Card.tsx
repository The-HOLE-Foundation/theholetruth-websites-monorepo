import { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

/**
 * Card variant styles using CVA
 */
const cardVariants = cva("bg-white rounded-lg transition-all", {
  variants: {
    shadow: {
      none: "",
      soft: "shadow-soft",
      medium: "shadow-medium",
      strong: "shadow-strong",
    },
    padding: {
      none: "p-0",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
      xl: "p-10",
    },
    hover: {
      none: "",
      lift: "hover:shadow-strong hover:-translate-y-1",
      glow: "hover:shadow-medium hover:border-brand-orange",
    },
  },
  defaultVariants: {
    shadow: "soft",
    padding: "md",
    hover: "none",
  },
});

export interface CardProps extends VariantProps<typeof cardVariants> {
  children: ReactNode;
  className?: string;
  header?: ReactNode;
  footer?: ReactNode;
}

/**
 * Card Component
 *
 * A flexible container component with HOLE Foundation styling.
 * Supports headers, footers, various shadows, and hover effects.
 *
 * @example
 * ```tsx
 * <Card
 *   shadow="medium"
 *   padding="lg"
 *   hover="lift"
 *   header={<h3 className="font-bold">Card Title</h3>}
 * >
 *   <p>Card content goes here</p>
 * </Card>
 * ```
 */
export const Card = ({
  children,
  className,
  header,
  footer,
  shadow,
  padding,
  hover,
}: CardProps) => {
  return (
    <div className={cn(cardVariants({ shadow, padding, hover }), className)}>
      {header && (
        <div className="border-b border-gray-200 pb-4 mb-4">{header}</div>
      )}
      {children}
      {footer && (
        <div className="border-t border-gray-200 pt-4 mt-4">{footer}</div>
      )}
    </div>
  );
};

/**
 * StatCard Component
 *
 * A specialized card for displaying statistics with HOLE Foundation styling.
 */
export interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    value: number;
    direction: "up" | "down";
  };
  className?: string;
}

export const StatCard = ({
  label,
  value,
  icon,
  trend,
  className,
}: StatCardProps) => {
  return (
    <Card shadow="medium" padding="lg" className={className}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-brand-gray mb-1">{label}</p>
          <p className="text-3xl font-bold font-agency text-brand-martinique">
            {value}
          </p>
          {trend && (
            <div
              className={cn("flex items-center gap-1 mt-2 text-sm", {
                "text-brand-success": trend.direction === "up",
                "text-brand-error": trend.direction === "down",
              })}
            >
              {trend.direction === "up" ? (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 15l7-7 7 7"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              )}
              <span>{Math.abs(trend.value)}%</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="text-brand-orange opacity-80 text-4xl">{icon}</div>
        )}
      </div>
    </Card>
  );
};
