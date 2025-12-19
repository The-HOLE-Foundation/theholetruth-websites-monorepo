# Deployment Guide

Comprehensive guide for deploying HOLE Foundation monorepo to Cloudflare.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [GitHub Actions CI/CD (Recommended)](#github-actions-cicd-recommended)
3. [Manual Cloudflare Pages Deployment](#manual-cloudflare-pages-deployment)
4. [Docker Container Deployment](#docker-container-deployment)
5. [Environment Variables](#environment-variables)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Tools Required

- Node.js 20+
- pnpm 8+
- wrangler 4+ (for manual deployments)
- Docker (for container deployments)
- Git

### Accounts Required

- GitHub account (for CI/CD)
- Cloudflare account with Pages access
- Cloudflare API token with Pages permissions

### Get Your Cloudflare Credentials

```bash
# Account ID
wrangler whoami
# Look for: Account ID: 1a25a792e801e687b9fe4932030cf6a6

# Create API token
# Go to: https://dash.cloudflare.com/profile/api-tokens
# Use template: "Edit Cloudflare Workers"
# Or create custom with: Account.Cloudflare Pages (Edit)
```

---

## GitHub Actions CI/CD (Recommended)

**Automatic deployment on every push to `main`.**

### Step 1: Initialize Git Repository

```bash
cd hole-foundation-monorepo

# Initialize if not already done
git init

# Create main branch
git checkout -b main

# Add all files
git add .
git commit -m "Initial commit: HOLE Foundation monorepo"

# Add remote (create repo on GitHub first)
git remote add origin https://github.com/your-org/hole-foundation-monorepo.git

# Push
git push -u origin main
```

### Step 2: Configure GitHub Secrets

1. Go to your GitHub repository
2. Settings → Secrets and variables → Actions
3. Click "New repository secret"
4. Add these secrets:

| Secret Name | Value | Description |
|------------|-------|-------------|
| `CLOUDFLARE_API_TOKEN` | `your-api-token` | From Cloudflare dashboard |
| `CLOUDFLARE_ACCOUNT_ID` | `1a25a792e801e687b9fe4932030cf6a6` | Your Cloudflare account ID |

### Step 3: Create Cloudflare Pages Projects

**Option A: Via Cloudflare Dashboard**

1. Go to: https://dash.cloudflare.com/pages
2. Create two projects:
   - `foundation-v2-dev`
   - `theholetruth-v2-dev`

**Option B: Via Wrangler CLI**

```bash
# These will be auto-created on first deployment
# GitHub Actions handles this automatically
```

### Step 4: Configure Environment Variables

Add secrets to Cloudflare Pages (for each project):

```bash
# Foundation app
wrangler pages secret put DATABASE_URL --project-name foundation-v2-dev
wrangler pages secret put AUTH0_DOMAIN --project-name foundation-v2-dev
wrangler pages secret put AUTH0_CLIENT_ID --project-name foundation-v2-dev

# TheHoleTruth app
wrangler pages secret put AUTH0_DOMAIN --project-name theholetruth-v2-dev
wrangler pages secret put AUTH0_CLIENT_ID --project-name theholetruth-v2-dev
```

### Step 5: Deploy!

```bash
# Simply push to main
git push origin main

# GitHub Actions will:
# 1. Run CI checks (build, lint, type-check)
# 2. Build both apps
# 3. Deploy to Cloudflare Pages
```

### Monitoring Deployments

- **GitHub:** Actions tab shows workflow status
- **Cloudflare:** Pages dashboard shows deployment history
- **URLs:**
  - Foundation: `https://[hash].foundation-v2-dev.pages.dev`
  - TheHoleTruth: `https://[hash].theholetruth-v2-dev.pages.dev`

### Workflow Files

Located in `.github/workflows/`:

- `ci.yml` - Build and test on PR
- `deploy-foundation.yml` - Deploy foundation-v2 to Pages
- `deploy-theholetruth.yml` - Deploy theholetruth-v2 to Pages

---

## Manual Cloudflare Pages Deployment

**For manual deployments or testing.**

### Deploy Foundation

```bash
# 1. Build
cd apps/foundation-v2
pnpm build

# 2. Deploy
wrangler pages deploy dist/spa \
  --project-name foundation-v2-dev \
  --branch main

# 3. Note the deployment URL
```

### Deploy TheHoleTruth

```bash
# 1. Build
cd apps/theholetruth-v2
pnpm build

# 2. Deploy
wrangler pages deploy dist/spa \
  --project-name theholetruth-v2-dev \
  --branch main
```

### Deploy to Production

```bash
# Change project name to production project
wrangler pages deploy dist/spa \
  --project-name foundation-v2-production \
  --branch production
```

---

## Docker Container Deployment

**Build a container image for Cloudflare Containers (Beta).**

### Step 1: Build Docker Image

```bash
# Build multi-stage image
docker build -t hole-foundation:latest .

# Test locally
docker run -p 8080:8080 hole-foundation:latest

# Visit:
# - Foundation: http://localhost:8080/
# - TheHoleTruth: http://localhost:8080/truth
```

### Step 2: Tag for Cloudflare Registry

```bash
# Format: registry.cloudflare.com/{account_id}/{image_name}:{tag}
docker tag hole-foundation:latest \
  registry.cloudflare.com/1a25a792e801e687b9fe4932030cf6a6/hole-foundation:v1.0.0
```

### Step 3: Authenticate with Cloudflare

```bash
# Login to Cloudflare Container Registry
docker login registry.cloudflare.com
# Username: your-cloudflare-email@example.com
# Password: your-cloudflare-api-token
```

### Step 4: Push to Cloudflare

```bash
docker push registry.cloudflare.com/1a25a792e801e687b9fe4932030cf6a6/hole-foundation:v1.0.0
```

### Step 5: Create wrangler.toml for Container

```toml
name = "hole-foundation-apps"
main = "src/index.js"
compatibility_date = "2025-12-18"
account_id = "1a25a792e801e687b9fe4932030cf6a6"

[[containers]]
max_instances = 5
instance_type = "basic"
class_name = "HoleFoundationApps"
image = "registry.cloudflare.com/1a25a792e801e687b9fe4932030cf6a6/hole-foundation:v1.0.0"
```

### Step 6: Deploy Container

```bash
wrangler deploy
```

### Container Features

The Docker container includes:
- **Both apps** in a single container
- **Express server** routing by path or subdomain
- **Health check** endpoint at `/health`
- **Multi-stage build** for optimal size
- **Production-ready** with only prod dependencies

---

## Environment Variables

### Development (.env files)

**apps/foundation-v2/.env:**
```bash
# Neon Database
DATABASE_URL=postgresql://neondb_owner:password@endpoint.neon.tech/neondb?sslmode=require

# Auth0
AUTH0_DOMAIN=dev-example.us.auth0.com
AUTH0_CLIENT_ID=your-client-id
AUTH0_CLIENT_SECRET=your-client-secret
AUTH0_CALLBACK_URL=http://localhost:8082/callback

# Vite environment variables (client-side)
VITE_AUTH0_DOMAIN=dev-example.us.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
VITE_API_BASE_URL=http://localhost:8082/api

# Cloudflare Turnstile
VITE_TURNSTILE_SITE_KEY=0x4AAA...
TURNSTILE_SECRET_KEY=0x4BBB...
```

**apps/theholetruth-v2/.env:**
```bash
# Auth0
AUTH0_DOMAIN=dev-example.us.auth0.com
AUTH0_CLIENT_ID=your-client-id
AUTH0_CLIENT_SECRET=your-client-secret
AUTH0_CALLBACK_URL=http://localhost:8083/callback

# Vite environment variables
VITE_AUTH0_DOMAIN=dev-example.us.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
VITE_API_BASE_URL=http://localhost:8083/api

# Cloudflare Turnstile
VITE_TURNSTILE_SITE_KEY=0x4AAA...
TURNSTILE_SECRET_KEY=0x4BBB...
```

### Production (Cloudflare Pages)

Add via Cloudflare dashboard or wrangler CLI:

```bash
# Via CLI
wrangler pages secret put SECRET_NAME --project-name foundation-v2-dev

# Via Dashboard
# Cloudflare Dashboard → Workers & Pages → foundation-v2-dev → Settings → Environment Variables
```

### Production (Cloudflare Containers)

Use Cloudflare Secrets Store:

```bash
# Create secrets in store
wrangler secrets-store secret create DATABASE_URL --store hole-foundation-secrets
wrangler secrets-store secret create AUTH0_DOMAIN --store hole-foundation-secrets

# Access in Worker via env.SECRETS
```

---

## Troubleshooting

### Build Errors

**Error: "Cannot find module"**
```bash
# Reinstall dependencies
rm -rf node_modules apps/*/node_modules packages/*/node_modules
pnpm install --frozen-lockfile
```

**Error: "EUNSUPPORTEDPROTOCOL"**
```bash
# Use pnpm, not npm
pnpm install  # ✅
```

### Deployment Errors

**Error: "Unauthorized" when pushing Docker image**
```bash
# Re-login to Cloudflare registry
docker logout registry.cloudflare.com
docker login registry.cloudflare.com
```

**Error: "Project not found"**
```bash
# Create the project first
wrangler pages project create foundation-v2-dev
```

**Error: "Build directory not found"**
```bash
# Build first
pnpm build
# Then deploy
```

### GitHub Actions Errors

**Error: "CLOUDFLARE_API_TOKEN not set"**
- Check GitHub repository secrets are configured
- Secret names must match exactly

**Error: "pages-action@v1 failed"**
- Verify Cloudflare API token has Pages permissions
- Check project name matches Cloudflare dashboard

### Runtime Errors

**Error: "Database connection failed"**
```bash
# Verify DATABASE_URL is set
wrangler pages secret put DATABASE_URL --project-name foundation-v2-dev

# Test connection
curl https://your-app.pages.dev/api/transparency/jurisdictions
```

**Error: "Auth0 redirect error"**
- Verify callback URLs in Auth0 dashboard match deployment URLs
- Add Cloudflare Pages URL to allowed callback URLs

---

## Production Checklist

Before deploying to production:

- [ ] Environment variables configured on Cloudflare
- [ ] Auth0 callback URLs updated for production domain
- [ ] Database connection tested on staging
- [ ] Custom domain configured (if applicable)
- [ ] Analytics/monitoring configured
- [ ] Error tracking configured (Sentry, etc.)
- [ ] CORS settings verified
- [ ] Content Security Policy (CSP) configured
- [ ] SSL/TLS certificates valid
- [ ] Backup strategy in place

---

## Next Steps

After successful deployment:

1. **Configure custom domains** in Cloudflare Pages
2. **Set up monitoring** (Cloudflare Analytics, Sentry)
3. **Configure caching** rules for static assets
4. **Enable Cloudflare security** features (DDoS, WAF)
5. **Set up staging environments** for testing

---

## Support

- **Cloudflare Docs:** https://developers.cloudflare.com/pages/
- **GitHub Actions:** https://docs.github.com/en/actions
- **HOLE Foundation:** https://theholefoundation.org
