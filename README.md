# HOLE Foundation Monorepo

Standalone monorepo for The HOLE Foundation web applications, ready for GitHub CI/CD and Cloudflare deployment.

## 🚀 Applications

- **foundation-v2** - The HOLE Foundation main website
- **theholetruth-v2** - TheHoleTruth.org transparency platform

## 📦 Packages

- `@hole/shared` - Shared utilities, auth, and components
- `@hole/tailgrids-components` - Shared Tailgrids design system components
- `@hole-foundation/transparency-database` - Neon database integration for US transparency laws

## 🛠️ Quick Start

### Prerequisites

- Node.js 20+
- pnpm 8+

### Installation

```bash
# Install dependencies
pnpm install

# Start all apps in development
pnpm dev

# Start specific app
pnpm dev:foundation
pnpm dev:theholetruth
```

### Building

```bash
# Build all apps
pnpm build

# Build specific app
pnpm build:foundation
pnpm build:theholetruth
```

## 🌐 Deployment Options

This monorepo supports **two deployment strategies**:

### Option 1: GitHub → Cloudflare Pages (Recommended)

**Automatic deployment via GitHub Actions when you push to `main`.**

#### Setup:

1. **Create GitHub repository:**
   ```bash
   cd hole-foundation-monorepo
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-org/hole-foundation-monorepo.git
   git push -u origin main
   ```

2. **Add GitHub Secrets:**
   - Go to Settings → Secrets and variables → Actions
   - Add these secrets:
     - `CLOUDFLARE_API_TOKEN` - Your Cloudflare API token
     - `CLOUDFLARE_ACCOUNT_ID` - Your Cloudflare account ID (`1a25a792e801e687b9fe4932030cf6a6`)

3. **Push to deploy:**
   ```bash
   git push origin main
   ```

GitHub Actions will automatically:
- Build the apps
- Deploy foundation-v2 to `foundation-v2-dev.pages.dev`
- Deploy theholetruth-v2 to `theholetruth-v2-dev.pages.dev`

#### Manual Cloudflare Pages Deployment:

```bash
# Build first
pnpm build:foundation

# Deploy using wrangler
cd apps/foundation-v2
wrangler pages deploy dist/spa --project-name foundation-v2-dev
```

### Option 2: Docker → Cloudflare Container

**Build a Docker image and deploy to Cloudflare Containers.**

#### Build Docker Image:

```bash
# Build the image
docker build -t hole-foundation-monorepo:latest .

# Tag for Cloudflare Container Registry
docker tag hole-foundation-monorepo:latest \
  registry.cloudflare.com/1a25a792e801e687b9fe4932030cf6a6/hole-foundation:v1.0.0

# Push to Cloudflare
docker push registry.cloudflare.com/1a25a792e801e687b9fe4932030cf6a6/hole-foundation:v1.0.0
```

#### Test Locally:

```bash
# Run container locally
docker run -p 8080:8080 hole-foundation-monorepo:latest

# Access apps
# Foundation: http://localhost:8080/
# TheHoleTruth: http://localhost:8080/truth
```

#### Deploy to Cloudflare Containers:

Update `wrangler.toml` with the new image tag and deploy:

```bash
wrangler deploy
```

## 🔧 Environment Variables

### Required for Production:

Create `.env` files (NEVER commit these!):

**apps/foundation-v2/.env:**
```bash
DATABASE_URL=postgresql://...@neon.tech/neondb?sslmode=require
AUTH0_DOMAIN=your-domain.us.auth0.com
AUTH0_CLIENT_ID=your-client-id
VITE_AUTH0_DOMAIN=your-domain.us.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
```

**apps/theholetruth-v2/.env:**
```bash
AUTH0_DOMAIN=your-domain.us.auth0.com
AUTH0_CLIENT_ID=your-client-id
VITE_AUTH0_DOMAIN=your-domain.us.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
```

### Cloudflare Pages Environment Variables:

Add environment variables via Cloudflare dashboard or CLI:

```bash
# Add to Cloudflare Pages
wrangler pages secret put DATABASE_URL --project-name foundation-v2-dev
wrangler pages secret put AUTH0_DOMAIN --project-name foundation-v2-dev
# ... etc
```

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Type checking
pnpm type-check

# Linting
pnpm lint
```

## 📝 Development Workflow

1. **Create feature branch:**
   ```bash
   git checkout -b feature/my-feature
   ```

2. **Make changes and test locally:**
   ```bash
   pnpm dev
   ```

3. **Commit and push:**
   ```bash
   git add .
   git commit -m "feat: add my feature"
   git push origin feature/my-feature
   ```

4. **Create Pull Request** - GitHub Actions will run CI checks

5. **Merge to main** - Automatic deployment to Cloudflare Pages

## 🏗️ Monorepo Structure

```
hole-foundation-monorepo/
├── apps/
│   ├── foundation-v2/       # Foundation website
│   │   ├── client/          # React frontend
│   │   ├── server/          # Express backend
│   │   └── package.json
│   └── theholetruth-v2/     # TheHoleTruth website
│       ├── client/          # React frontend
│       ├── server/          # Express backend
│       └── package.json
├── packages/
│   ├── shared/              # Shared utilities
│   ├── tailgrids-components/  # Design system
│   └── transparency-database/ # Neon database
├── .github/
│   └── workflows/           # CI/CD workflows
├── Dockerfile               # Container deployment
├── pnpm-workspace.yaml      # Workspace config
└── package.json             # Root package
```

## 🔐 Security

- **NEVER commit `.env` files** - They're in `.gitignore`
- **NEVER commit secrets** - Use Cloudflare Secrets Store or environment variables
- **Use GitHub Secrets** for CI/CD credentials
- **Review `.gitignore`** before committing

## 📚 Additional Documentation

- [Deployment Guide](./DEPLOYMENT.md)
- [Contributing Guidelines](./CONTRIBUTING.md)
- [Architecture Overview](./ARCHITECTURE.md)

## 🆘 Troubleshooting

### Build fails with "EUNSUPPORTEDPROTOCOL"

Use `pnpm` instead of `npm`:
```bash
pnpm install  # ✅ Correct
npm install   # ❌ Wrong
```

### Port conflicts

Change ports in individual app configs or:
```bash
PORT=3001 pnpm dev:foundation
```

### Missing dependencies

```bash
pnpm install --frozen-lockfile
```

## 📞 Support

- Issues: https://github.com/your-org/hole-foundation-monorepo/issues
- Docs: https://theholefoundation.org/docs

## 📄 License

Copyright © 2025 The HOLE Foundation. All rights reserved.
