import { ReactNode } from "react";

/**
 * Common component size variants
 */
export type Size = "xs" | "sm" | "md" | "lg" | "xl";

/**
 * Brand color variants from HOLE Foundation palette
 */
export type ColorVariant =
  | "martinique" // Primary brand color - #172144
  | "dark" // Dark background - #1a1f28
  | "orange" // Accent color - #F45F00
  | "gray" // Muted text/borders - #8b949e
  | "success" // Success states - #10b981
  | "warning" // Warning states - #f59e0b
  | "error" // Error states - #ef4444
  | "info"; // Info states - #3b82f6

/**
 * Component visual style variants
 */
export type Variant = "solid" | "outline" | "ghost" | "link";

/**
 * Common component props
 */
export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

/**
 * Props for components with size variants
 */
export interface SizableProps extends BaseComponentProps {
  size?: Size;
}

/**
 * Props for components with color variants
 */
export interface ColoredProps extends BaseComponentProps {
  color?: ColorVariant;
}

/**
 * Props for components with visual style variants
 */
export interface VariantProps extends BaseComponentProps {
  variant?: Variant;
}

/**
 * Modal-specific types
 */
export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: Extract<Size, "sm" | "md" | "lg" | "xl">;
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}
