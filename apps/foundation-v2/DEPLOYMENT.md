# The HOLE Foundation v2 - Deployment Guide

## Worker Configuration

This project is **permanently linked** to specific Cloudflare Workers:

### Production
- **Worker Name:** `theholefoundation-org-active`
- **Account:** The HOLE Foundation (`1a25a792e801e687b9fe4932030cf6a6`)
- **Live URL:** https://theholefoundation-org-active.joe-1a2.workers.dev

### Environments
- **Staging:** `theholefoundation-org-staging`
- **Preview:** `theholefoundation-org-preview` (auto-deployed for PRs)
- **Test:** `theholefoundation-org-test`

## How It Works

The `wrangler.toml` file contains two critical settings that ensure **every deployment goes to the same worker**:

```toml
name = "theholefoundation-org-active"          # Worker script name
account_id = "1a25a792e801e687b9fe4932030cf6a6"  # Account ID
```

**These two fields together uniquely identify the worker.** When you run `wrangler deploy`, it will:
1. Look for a worker named `theholefoundation-org-active` in account `1a25a792e801e687b9fe4932030cf6a6`
2. Update that existing worker (never creates a new one)
3. Deploy to the same URL every time

## Deployment Commands

### Production Deploy
```bash
# From the foundation-v2 directory
pnpm build
wrangler deploy
```

### Deploy to Staging
```bash
pnpm build
wrangler deploy --env staging
```

### Deploy to Test
```bash
pnpm build
wrangler deploy --env test
```

### Check Current Deployment
```bash
wrangler deployments list
```

### View Live Worker
```bash
wrangler tail  # Stream live logs
wrangler tail --env staging  # Staging logs
```

### Open Dashboard
```bash
wrangler open
```

## Workers Builds (GitHub Integration)

This project uses **Cloudflare Workers Builds** for automatic deployments:

- **Trigger:** Push to `main` branch
- **Build Command:** Defined in `wrangler.toml` under `[build]`
- **Auto-deploy:** Yes (via GitHub integration)

When you push to GitHub, Cloudflare automatically:
1. Runs the build command
2. Deploys to the worker
3. Shows build status in Cloudflare dashboard

## Architecture

This is a **Cloudflare Workers** project using:
- **Framework:** Hono (lightweight edge framework)
- **Static Assets:** Served via Workers Assets from `dist/spa`
- **Database:** Neon PostgreSQL via Hyperdrive (connection pooling)
- **Storage:** R2 bucket for user-generated content
- **API Routes:** Handled by Hono worker
- **Entry Point:** `dist/server/worker-hono.mjs`

## Bindings & Resources

### Hyperdrive (Database Connection Pooling)
- **Binding:** `HYPERDRIVE`
- **ID:** `5ae0aa01a75645f39cb45f06f24f7989`
- Provides optimized connection pooling to Neon PostgreSQL

### R2 Bucket (User Content)
- **Binding:** `USER_CONTENT`
- **Bucket:** `hole-user-content`
- For storing user-uploaded files

### Secrets (via `wrangler secret put`)
- `TURNSTILE_SECRET_KEY` - Cloudflare Turnstile verification
- `DATABASE_URL` - Neon PostgreSQL connection string
- `ANTHROPIC_API_KEY` - Claude API for AI features
- `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID`, `AUTH0_AUDIENCE`, `AUTH0_CLIENT_SECRET`

### Environment Variables
- `TURNSTILE_SITE_KEY` - Public key (OK to commit)
- `ENVIRONMENT` - `production`, `staging`, `preview`, or `test`
- `NODE_ENV` - `production`

## Observability

Logging is **enabled** for all environments:
- **Sampling Rate:** 100% (1.0) - logs all requests
- **Invocation Logs:** Enabled
- **Traces:** Enabled

View logs:
```bash
wrangler tail
wrangler tail --env staging
```

## Troubleshooting

### "Worker not found" Error
1. Check you're in the correct directory (`apps/foundation-v2`)
2. Verify `wrangler.toml` has the correct `name` and `account_id`
3. Run `wrangler whoami` to verify you're logged in

### Build Fails on GitHub
1. Check the build command in `[build]` section
2. Verify dependencies are properly listed in `package.json`
3. Check Workers Builds dashboard for detailed logs

### Wrong Account
If it deploys to the wrong Cloudflare account:
- **Solution:** Ensure `account_id = "1a25a792e801e687b9fe4932030cf6a6"` is in the config

## Custom Domain (Future)

To add custom domains:
```bash
wrangler routes add "theholefoundation.org/*"
wrangler routes add "*.theholefoundation.org/*"
```

## Related Files

- `wrangler.toml` - Worker configuration (THIS FILE LOCKS THE WORKER)
- `vite.config.server.ts` - Builds the Hono worker
- `server/worker-hono.ts` - Worker entry point
- `dist/spa/` - Static assets (client build)
- `dist/server/worker-hono.mjs` - Compiled worker script
