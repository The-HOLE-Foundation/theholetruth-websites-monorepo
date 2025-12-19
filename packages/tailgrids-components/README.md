# @hole/tailgrids-components

Shared Tailgrids Pro components library for HOLE Foundation websites.

## Overview

This package provides reusable UI components from Tailgrids Pro, customized with HOLE Foundation branding and styling.

## Usage

The Tailgrids Pro package is mounted read-only at `/workspace/tailgrids-pro/` in the devcontainer.

### Adding Components

1. Browse available components in `/workspace/tailgrids-pro/`
2. Copy components you need into `src/components/`
3. Customize with HOLE Foundation brand colors
4. Export from `src/index.ts`

### Using Components

In your apps:

```tsx
import { Hero, Footer } from '@hole/tailgrids-components';

export default function Page() {
  return (
    <>
      <Hero />
      <Footer />
    </>
  );
}
```

## Development

```bash
# Watch mode (rebuilds on changes)
pnpm dev

# Build for production
pnpm build

# Type checking
pnpm type-check
```

## Brand Guidelines

When customizing components, use HOLE Foundation brand colors and typography as defined in the Foundation's brand guidelines.

## License

This package is private and for HOLE Foundation use only.
