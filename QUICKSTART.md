# 🚀 Quick Start Guide

Get the HOLE Foundation monorepo running in 5 minutes.

## Prerequisites

- Node.js 20+
- pnpm 8+
- Git

## 1. Install Dependencies

```bash
cd hole-foundation-monorepo
pnpm install
```

**Time:** ~30 seconds

## 2. Configure Environment Variables

```bash
# Copy example files
cp .env.example .env
cd apps/foundation-v2 && cp .env.example .env && cd ../..
cd apps/theholetruth-v2 && cp .env.example .env && cd ../..

# Edit the .env files with your credentials
```

**Required for foundation-v2:**
- `DATABASE_URL` - Neon PostgreSQL connection string
- `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID` - Auth0 credentials

**Required for theholetruth-v2:**
- `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID` - Auth0 credentials

## 3. Start Development

```bash
# Start all apps
pnpm dev

# OR start specific app
pnpm dev:foundation    # http://localhost:8082
pnpm dev:theholetruth  # http://localhost:8083
```

**Time:** ~10 seconds to start

## 4. Build for Production

```bash
# Build all apps
pnpm build

# OR build specific app
pnpm build:foundation
pnpm build:theholetruth
```

**Time:** ~5 seconds per app

## 5. Deploy to Cloudflare Pages (Method 1: GitHub Actions)

### Setup (One-time)

```bash
# Initialize git
git init
git add .
git commit -m "Initial commit"

# Create GitHub repo, then:
git remote add origin https://github.com/your-org/hole-foundation-monorepo.git
git push -u origin main
```

### Add GitHub Secrets

Go to: Repository Settings → Secrets → Actions

Add:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID` = `1a25a792e801e687b9fe4932030cf6a6`

### Add Cloudflare Secrets

```bash
wrangler pages secret put DATABASE_URL --project-name foundation-v2-dev
wrangler pages secret put AUTH0_DOMAIN --project-name foundation-v2-dev
wrangler pages secret put AUTH0_CLIENT_ID --project-name foundation-v2-dev
```

### Deploy

```bash
git push origin main
# GitHub Actions automatically deploys!
```

## 6. Deploy to Cloudflare Pages (Method 2: Manual)

```bash
# Build
pnpm build:foundation

# Deploy
cd apps/foundation-v2
wrangler pages deploy dist/spa --project-name foundation-v2-dev
```

## 7. Deploy as Docker Container

```bash
# Build image
docker build -t hole-foundation:latest .

# Test locally
docker run -p 8080:8080 hole-foundation:latest
# Visit: http://localhost:8080/

# Tag for Cloudflare
docker tag hole-foundation:latest \
  registry.cloudflare.com/1a25a792e801e687b9fe4932030cf6a6/hole-foundation:v1.0.0

# Push
docker push registry.cloudflare.com/1a25a792e801e687b9fe4932030cf6a6/hole-foundation:v1.0.0
```

## Common Commands

```bash
# Development
pnpm dev                  # Start all apps
pnpm dev:foundation       # Start foundation-v2 only
pnpm dev:theholetruth     # Start theholetruth-v2 only

# Building
pnpm build                # Build all apps
pnpm build:foundation     # Build foundation-v2
pnpm build:theholetruth   # Build theholetruth-v2

# Quality checks
pnpm type-check           # TypeScript type checking
pnpm lint                 # ESLint
pnpm format               # Prettier formatting

# Deployment
pnpm deploy:foundation    # Deploy foundation-v2
pnpm deploy:theholetruth  # Deploy theholetruth-v2

# Cleanup
pnpm clean                # Remove build artifacts and node_modules
```

## Troubleshooting

### "EUNSUPPORTEDPROTOCOL" error

Use `pnpm` instead of `npm`:
```bash
pnpm install  # ✅
npm install   # ❌
```

### Port already in use

```bash
# Kill process on port 8082
lsof -ti:8082 | xargs kill -9

# OR change port
PORT=3001 pnpm dev:foundation
```

### Dependencies not installing

```bash
# Clear cache and reinstall
rm -rf node_modules apps/*/node_modules packages/*/node_modules
pnpm install
```

### Build fails

```bash
# Ensure all dependencies are installed
pnpm install

# Check for TypeScript errors
pnpm type-check
```

## Next Steps

- **Full Documentation:** [README.md](./README.md)
- **Deployment Guide:** [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Contributing:** [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Export Details:** [EXPORT-SUMMARY.md](./EXPORT-SUMMARY.md)

## Support

- **Issues:** https://github.com/your-org/hole-foundation-monorepo/issues
- **Docs:** https://theholefoundation.org/docs
- **Email:** dev@theholefoundation.org

---

**You're ready to go!** 🎉

For detailed deployment options and CI/CD setup, see [DEPLOYMENT.md](./DEPLOYMENT.md).
