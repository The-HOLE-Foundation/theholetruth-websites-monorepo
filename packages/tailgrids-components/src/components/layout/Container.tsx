import React, { HTMLAttributes, ReactNode } from "react";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  padding?: boolean;
  center?: boolean;
}

const sizeStyles = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  xl: "max-w-[1400px]",
  full: "max-w-full",
};

export const Container: React.FC<ContainerProps> = ({
  children,
  size = "lg",
  padding = true,
  center = true,
  className = "",
  ...props
}) => {
  const centerStyles = center ? "mx-auto" : "";
  const paddingStyles = padding ? "px-4 sm:px-6 lg:px-8" : "";

  return (
    <div
      className={`${sizeStyles[size]} ${centerStyles} ${paddingStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  background?: "white" | "gray" | "dark" | "gradient";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

const backgroundStyles = {
  white: "bg-white",
  gray: "bg-gray-50",
  dark: "bg-brand-martinique text-white",
  gradient: "bg-gradient-to-br from-brand-martinique to-brand-dark",
};

const sectionPaddingStyles = {
  none: "py-0",
  sm: "py-8",
  md: "py-12",
  lg: "py-16",
  xl: "py-24",
};

export const Section: React.FC<SectionProps> = ({
  children,
  background = "white",
  padding = "lg",
  className = "",
  ...props
}) => {
  return (
    <section
      className={`${backgroundStyles[background]} ${sectionPaddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </section>
  );
};

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: "none" | "sm" | "md" | "lg" | "xl";
  responsive?: boolean;
}

const colsStyles = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  6: "grid-cols-6",
  12: "grid-cols-12",
};

const gapStyles = {
  none: "gap-0",
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-8",
  xl: "gap-12",
};

export const Grid: React.FC<GridProps> = ({
  children,
  cols = 3,
  gap = "md",
  responsive = true,
  className = "",
  ...props
}) => {
  const responsiveStyles = responsive
    ? "grid-cols-1 sm:grid-cols-2 md:" + colsStyles[cols]
    : colsStyles[cols];

  return (
    <div className={`grid ${responsiveStyles} ${gapStyles[gap]} ${className}`} {...props}>
      {children}
    </div>
  );
};

export interface FlexProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  direction?: "row" | "col";
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  gap?: "none" | "sm" | "md" | "lg" | "xl";
  wrap?: boolean;
}

const directionStyles = {
  row: "flex-row",
  col: "flex-col",
};

const alignStyles = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

const justifyStyles = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
};

export const Flex: React.FC<FlexProps> = ({
  children,
  direction = "row",
  align = "start",
  justify = "start",
  gap = "md",
  wrap = false,
  className = "",
  ...props
}) => {
  const wrapStyles = wrap ? "flex-wrap" : "";

  return (
    <div
      className={`flex ${directionStyles[direction]} ${alignStyles[align]} ${justifyStyles[justify]} ${gapStyles[gap]} ${wrapStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  orientation = "horizontal",
  className = "",
}) => {
  const orientationStyles =
    orientation === "horizontal"
      ? "w-full h-px"
      : "h-full w-px";

  return (
    <div className={`bg-brand-gray/20 ${orientationStyles} ${className}`} />
  );
};

export interface SpacerProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const spacerStyles = {
  sm: "h-4",
  md: "h-8",
  lg: "h-12",
  xl: "h-16",
};

export const Spacer: React.FC<SpacerProps> = ({ size = "md", className = "" }) => {
  return <div className={`${spacerStyles[size]} ${className}`} />;
};
