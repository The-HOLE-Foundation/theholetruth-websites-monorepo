# HOLE Foundation Design System

A comprehensive design system built on [Tailgrids](https://tailgrids.com/) components and customized with The HOLE Foundation brand identity.

## Overview

This design system provides a complete set of reusable, accessible, and brand-consistent React components for building HOLE Foundation websites and applications.

### Features

- ✨ **Brand-Consistent**: All components styled with HOLE Foundation colors, typography, and design language
- 🎨 **Customizable**: Built with `class-variance-authority` for easy variant management
- ♿ **Accessible**: Following accessibility best practices
- 📱 **Responsive**: Mobile-first design approach
- 🎯 **Type-Safe**: Full TypeScript support with comprehensive type definitions
- 🚀 **Performance**: Optimized with Tailwind CSS for minimal bundle size

## Brand Identity

### Colors

```typescript
{
  martinique: "#172144", // Primary brand color
  dark: "#1a1f28",       // Dark backgrounds
  orange: "#F45F00",     // Accent color
  gray: "#8b949e",       // Muted text/borders
  success: "#10b981",    // Success states
  warning: "#f59e0b",    // Warning states
  error: "#ef4444",      // Error states
  info: "#3b82f6",       // Info states
}
```

### Typography

- **Headings**: Agency FB (sans-serif)
- **Body Text**: Martian Mono (monospace)

## Installation

The design system is already integrated into the project. To use components:

```tsx
import { Button, Input, Card, Modal } from "@/design-system";
```

## Components

### UI Components

#### Button

Versatile button component with multiple variants, colors, and sizes.

```tsx
<Button color="martinique" variant="solid" size="md">
  Click Me
</Button>

<Button color="orange" variant="outline" leftIcon={<Icon />}>
  With Icon
</Button>

<Button color="success" isLoading>
  Loading...
</Button>
```

**Props:**
- `color`: martinique | dark | orange | gray | success | warning | error | info
- `variant`: solid | outline | ghost | link
- `size`: xs | sm | md | lg | xl
- `rounded`: none | sm | md | lg | full
- `fullWidth`: boolean
- `isLoading`: boolean
- `leftIcon`, `rightIcon`: ReactNode

### Form Components

#### Input

Flexible input field with icons, addons, and validation states.

```tsx
<Input
  label="Email"
  type="email"
  placeholder="your@email.com"
  leftIcon={<Mail className="h-5 w-5" />}
  error="Invalid email address"
/>

<Input
  label="Amount"
  type="number"
  leftAddon="USD"
  placeholder="100.00"
/>
```

#### Textarea

Multi-line text input.

```tsx
<Textarea
  label="Message"
  placeholder="Your message here..."
  rows={4}
/>
```

#### Select

Dropdown selection input.

```tsx
<Select
  label="Country"
  options={[
    { value: "us", label: "United States" },
    { value: "uk", label: "United Kingdom" },
  ]}
/>
```

#### Checkbox & Radio

```tsx
<Checkbox label="I agree to terms" />
<Radio name="plan" label="Monthly Plan" />
```

### Layout Components

#### Card

Flexible container with headers, footers, and hover effects.

```tsx
<Card
  shadow="medium"
  padding="lg"
  hover="lift"
  header={<h3>Card Title</h3>}
  footer={<Button>Action</Button>}
>
  Card content
</Card>
```

#### StatCard

Specialized card for displaying statistics.

```tsx
<StatCard
  label="Total Donations"
  value="$24,500"
  icon={<DollarSign />}
  trend={{ value: 12.5, direction: "up" }}
/>
```

### Feedback Components

#### Modal

Customizable modal dialog with multiple sizes.

```tsx
const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  size="md"
  footer={
    <>
      <Button onClick={() => setIsOpen(false)}>Cancel</Button>
      <Button onClick={handleConfirm}>Confirm</Button>
    </>
  }
>
  Modal content
</Modal>
```

#### ConfirmationModal

Pre-styled confirmation dialog.

```tsx
<ConfirmationModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onConfirm={handleConfirm}
  title="Confirm Action"
  confirmText="Yes, proceed"
  cancelText="No, cancel"
  confirmColor="orange"
>
  Are you sure?
</ConfirmationModal>
```

## Utilities

### cn()

Utility for merging Tailwind CSS classes with proper precedence.

```tsx
import { cn } from "@/design-system";

<div className={cn("base-class", conditionalClass && "conditional", props.className)} />
```

## Hooks

### useModal

Hook for handling modal behaviors (click outside, escape key, body scroll lock).

```tsx
const { modalRef } = useModal({
  isOpen,
  onClose,
  closeOnOverlayClick: true,
  closeOnEscape: true,
});
```

## Directory Structure

```
design-system/
├── components/
│   ├── ui/           # UI components (Button, etc.)
│   ├── forms/        # Form components (Input, Select, etc.)
│   ├── layout/       # Layout components (Card, etc.)
│   └── feedback/     # Feedback components (Modal, etc.)
├── hooks/            # Custom React hooks
├── utils/            # Utility functions
├── types/            # TypeScript type definitions
├── index.ts          # Main export file
└── README.md         # This file
```

## Development

### Adding New Components

1. Create component file in appropriate subdirectory
2. Define component with CVA variants for styling
3. Export from subdirectory index
4. Add to main `design-system/index.ts`
5. Document in this README
6. Add examples to showcase page

### Styling Guidelines

- Use `class-variance-authority` for variant management
- Always provide default variants
- Use HOLE Foundation brand colors from tailwind config
- Follow existing component patterns for consistency
- Ensure accessibility (ARIA labels, keyboard navigation)

## Showcase

View all components in action:

```bash
# Run the dev server
npm run dev

# Navigate to /design-system-showcase
```

The showcase page (`client/pages/DesignSystemShowcase.tsx`) demonstrates all components with interactive examples.

## Dependencies

- React 18+
- TypeScript 5+
- Tailwind CSS 3+
- class-variance-authority
- clsx
- tailwind-merge
- lucide-react (for icons)

## License

Internal use only - The HOLE Foundation

---

Built with ❤️ by The HOLE Foundation
