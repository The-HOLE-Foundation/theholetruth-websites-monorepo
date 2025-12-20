# TheHoleTruth v2.1 - Deployment Guide

## Worker Configuration

This project is **permanently linked** to a specific Cloudflare Worker:

- **Worker Name:** `theholetruth-v2-1`
- **Account:** The HOLE Foundation (`1a25a792e801e687b9fe4932030cf6a6`)
- **Live URL:** https://theholetruth-v2-1.joe-1a2.workers.dev

## How It Works

The `wrangler.toml` file contains two critical settings that ensure **every deployment goes to the same worker**:

```toml
name = "theholetruth-v2-1"              # Worker script name
account_id = "1a25a792e801e687b9fe4932030cf6a6"  # Account ID
```

**These two fields together uniquely identify the worker.** When you run `wrangler deploy`, it will:
1. Look for a worker named `theholetruth-v2-1` in account `1a25a792e801e687b9fe4932030cf6a6`
2. Update that existing worker (never creates a new one)
3. Deploy to the same URL every time

## Deployment Commands

### Build and Deploy
```bash
# From the theholetruth-v2 directory
pnpm build
wrangler deploy
```

### Check Current Deployment
```bash
wrangler deployments list
```

### View Live Worker
```bash
wrangler tail  # Stream live logs
```

### Open Dashboard
```bash
wrangler open
```

## Troubleshooting

### "Worker not found" Error
If you get an error saying the worker doesn't exist:
1. Check you're in the correct directory (`apps/theholetruth-v2`)
2. Verify `wrangler.toml` has the correct `name` and `account_id`
3. Run `wrangler whoami` to verify you're logged in to the right account

### Different URL Each Time
If deployments create different URLs:
- **Problem:** The `name` field in `wrangler.toml` is missing or changing
- **Solution:** Ensure `name = "theholetruth-v2-1"` is always in the config

### Wrong Account
If it deploys to the wrong Cloudflare account:
- **Problem:** The `account_id` field is missing
- **Solution:** Ensure `account_id = "1a25a792e801e687b9fe4932030cf6a6"` is in the config

## Architecture

This is a **Cloudflare Workers** project (not Pages) using:
- **Framework:** Hono (lightweight edge framework)
- **Static Assets:** Served via Workers Sites from `dist/spa`
- **API Routes:** Handled by Hono worker
- **Database:** Neon PostgreSQL via Secrets Store
- **Entry Point:** `dist/server/worker-hono.mjs`

## Custom Domain (Future)

To add a custom domain:
```bash
wrangler routes add "theholetruth.org/*"
wrangler routes add "*.theholetruth.org/*"
```

## Related Files

- `wrangler.toml` - Worker configuration (THIS FILE LOCKS THE WORKER)
- `vite.config.server.ts` - Builds the Hono worker
- `server/worker-hono.ts` - Worker entry point
- `dist/spa/` - Static assets (client build)
- `dist/server/worker-hono.mjs` - Compiled worker script
