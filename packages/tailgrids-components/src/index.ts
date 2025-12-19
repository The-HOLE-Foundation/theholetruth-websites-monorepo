/**
 * HOLE Foundation Design System
 *
 * A comprehensive design system built on Tailgrids components
 * and customized with HOLE Foundation brand colors and typography.
 *
 * @version 1.0.0
 */

// New Design System Components (from donate app)
export { Button } from "./components/ui/Button";
export type { ButtonProps } from "./components/ui/Button";

export { Card, StatCard } from "./components/layout/Card";
export type { CardProps, StatCardProps } from "./components/layout/Card";

// Form Components
// Note: Input, Textarea, Select, Checkbox, Radio are all in Input.tsx from existing package
export * from "./components/forms";

// Hooks (existing from original package)
export { useModal } from "./hooks/useModal";
export type { UseModalReturn } from "./hooks/useModal";

// Utilities
export { cn } from "./utils/cn";

// Types
export type {
  Size,
  ColorVariant,
  Variant,
  BaseComponentProps,
  SizableProps,
  ColoredProps,
  VariantProps,
} from "./types/index";

// Note: Modal components from new design system need integration with existing useModal hook
// TODO: Integrate Modal and ConfirmationModal from "./components/feedback/Modal"

// SEO Components
export { SEO, SchemaGenerators } from "./components/SEO";
export type { SEOProps } from "./components/SEO";
