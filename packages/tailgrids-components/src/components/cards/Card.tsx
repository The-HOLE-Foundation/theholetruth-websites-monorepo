import React, { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "outlined" | "elevated";
  padding?: "none" | "sm" | "md" | "lg";
  hoverable?: boolean;
}

const variantStyles = {
  default: "bg-white border border-brand-gray/20",
  outlined: "bg-transparent border-2 border-brand-martinique",
  elevated: "bg-white shadow-lg",
};

const paddingStyles = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export const Card: React.FC<CardProps> = ({
  children,
  variant = "default",
  padding = "md",
  hoverable = false,
  className = "",
  ...props
}) => {
  const hoverStyles = hoverable
    ? "transition-all duration-200 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
    : "";

  return (
    <div
      className={`rounded-xl ${variantStyles[variant]} ${paddingStyles[padding]} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export interface CardHeaderProps {
  title: string | ReactNode;
  subtitle?: string | ReactNode;
  action?: ReactNode;
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  title,
  subtitle,
  action,
  className = "",
}) => {
  return (
    <div className={`flex items-start justify-between mb-4 ${className}`}>
      <div>
        <h3 className="text-h4 font-agency font-semibold text-brand-martinique">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-1 text-sm-custom text-brand-gray font-martianmono">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="ml-4">{action}</div>}
    </div>
  );
};

export interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

export const CardBody: React.FC<CardBodyProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`text-brand-gray font-martianmono ${className}`}>
      {children}
    </div>
  );
};

export interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export const CardFooter: React.FC<CardFooterProps> = ({
  children,
  className = "",
}) => {
  return (
    <div
      className={`mt-6 pt-4 border-t border-brand-gray/20 flex items-center justify-between ${className}`}
    >
      {children}
    </div>
  );
};

export interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  action,
  className = "",
}) => {
  return (
    <Card variant="elevated" hoverable className={className}>
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 p-4 rounded-full bg-brand-orange/10 text-brand-orange">
          {icon}
        </div>
        <h3 className="text-h4 font-agency font-semibold text-brand-martinique mb-2">
          {title}
        </h3>
        <p className="text-sm-custom text-brand-gray font-martianmono mb-4">
          {description}
        </p>
        {action && <div className="mt-auto">{action}</div>}
      </div>
    </Card>
  );
};

export interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    direction: "up" | "down";
    value: string;
  };
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  trend,
  className = "",
}) => {
  const trendColor = trend?.direction === "up" ? "text-green-600" : "text-red-600";
  const trendIcon =
    trend?.direction === "up" ? (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
          clipRule="evenodd"
        />
      </svg>
    ) : (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    );

  return (
    <Card variant="elevated" className={className}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm-custom text-brand-gray font-martianmono mb-1">
            {label}
          </p>
          <p className="text-h2 font-agency font-bold text-brand-martinique">
            {value}
          </p>
          {trend && (
            <div className={`flex items-center gap-1 mt-2 ${trendColor}`}>
              {trendIcon}
              <span className="text-sm font-martianmono">{trend.value}</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="p-3 rounded-lg bg-brand-orange/10 text-brand-orange">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};
