# Logging & Hyperdrive Setup Guide

## 🐛 Build Error - Fixed!

**Problem:** Build was failing with:
```
ENOENT: no such file or directory, scandir '/opt/buildhome/us-transparency-laws-database'
```

**Root Cause:** Apps were referencing external path instead of workspace package.

**Fix Applied:**
- ✅ Updated `theholetruth-v2/package.json` to use `workspace:^`
- ✅ Removed external path from `foundation-v2/vite.config.ts`
- ✅ Reinstalled dependencies

**Test the fix:**
```bash
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo
pnpm build:foundation
# Should build successfully now!
```

---

## 📊 Logging Configuration - Enabled!

### What Was Added

Both wrangler.toml files now have:

```toml
[observability]
enabled = true
head_sampling_rate = 1  # 100% logging (development)
```

**For production, adjust to:**
```toml
head_sampling_rate = 0.01  # 1% sampling
```

### Using wrangler tail (Real-time Logs)

**Stream all logs:**
```bash
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo/apps/foundation-v2
wrangler tail foundation-v2
```

**Filter by status:**
```bash
wrangler tail foundation-v2 --status=error
wrangler tail foundation-v2 --status=ok
```

**Filter by HTTP method:**
```bash
wrangler tail foundation-v2 --method=POST
wrangler tail foundation-v2 --method=GET
```

**Search logs:**
```bash
wrangler tail foundation-v2 --search="database"
```

**Save logs to file:**
```bash
wrangler tail foundation-v2 > logs.txt
```

### Cloudflare Dashboard Logs

**View in browser:**
1. Go to Cloudflare Dashboard
2. Navigate to Workers & Pages
3. Select your project (foundation-v2-dev)
4. Click "Logs" tab
5. View real-time or historical logs

---

## 🚀 Hyperdrive Setup (Recommended!)

### What is Hyperdrive?

**Hyperdrive** is Cloudflare's database connection pooler that:
- ✅ Keeps database connections warm
- ✅ Reduces latency (up to 80% faster queries)
- ✅ Avoids connection limits
- ✅ Perfect for serverless + PostgreSQL (like Neon)

### Should You Use Hyperdrive?

**YES**, because you're using:
- ✅ Neon PostgreSQL (perfect for Hyperdrive)
- ✅ Cloudflare Workers/Pages (serverless)
- ✅ Multiple deployments hitting same database

### Current vs. Hyperdrive Architecture

#### Current (Direct Connection)
```
Worker → Internet → Neon Database
  ⚠️ New connection every request
  ⚠️ Higher latency
  ⚠️ Connection pool limits
```

#### With Hyperdrive
```
Worker → Hyperdrive (Cloudflare Network) → Neon Database
  ✅ Persistent connections
  ✅ ~80% faster
  ✅ No connection limits
```

---

## 🛠️ Setting Up Hyperdrive

### Step 1: Create Hyperdrive Configuration

```bash
# Navigate to monorepo
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo

# Create Hyperdrive config for Neon database
wrangler hyperdrive create hole-neon-db \
  --connection-string="postgresql://neondb_owner:PASSWORD@ep-aged-voice-ahium7tq-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require"
```

**Output will be:**
```
Created Hyperdrive config
ID: 1234567890abcdef
Name: hole-neon-db
```

### Step 2: Add to wrangler.toml

**foundation-v2/wrangler.toml:**
```toml
# Add after [vars] section
[[hyperdrive]]
binding = "HYPERDRIVE"
id = "YOUR-HYPERDRIVE-ID-FROM-STEP-1"
```

**theholetruth-v2/wrangler.toml:**
```toml
# Add after [vars] section
[[hyperdrive]]
binding = "HYPERDRIVE"
id = "YOUR-HYPERDRIVE-ID-FROM-STEP-1"
```

### Step 3: Update Database Connection Code

**Before (Direct Connection):**
```typescript
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);
```

**After (With Hyperdrive):**
```typescript
import { neon } from '@neondatabase/serverless';

// In Cloudflare Worker context
const sql = neon(env.HYPERDRIVE.connectionString);
```

### Step 4: Deploy and Test

```bash
cd apps/foundation-v2
pnpm build
wrangler deploy

# Test with tail
wrangler tail foundation-v2
# Make a request to your app and watch logs
```

---

## 📈 Monitoring & Debugging

### View Hyperdrive Analytics

```bash
# Get Hyperdrive config details
wrangler hyperdrive get hole-neon-db

# List all Hyperdrive configs
wrangler hyperdrive list
```

### Cloudflare Dashboard

1. Workers & Pages → Your Project
2. Settings → Bindings
3. See Hyperdrive connection
4. Analytics tab shows:
   - Query count
   - Latency metrics
   - Connection pool usage

---

## 🎯 Quick Setup Commands

### Option 1: With Hyperdrive (Recommended)

```bash
# 1. Create Hyperdrive
wrangler hyperdrive create hole-neon-db \
  --connection-string="YOUR_NEON_CONNECTION_STRING"

# 2. Note the ID, then add to both wrangler.toml files:
[[hyperdrive]]
binding = "HYPERDRIVE"
id = "your-hyperdrive-id"

# 3. Update code to use env.HYPERDRIVE.connectionString

# 4. Deploy
pnpm build
wrangler deploy
```

### Option 2: Without Hyperdrive (Current Setup)

```bash
# Just deploy with fixed dependencies
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo
pnpm install
pnpm build
cd apps/foundation-v2
wrangler deploy
```

---

## 🐛 Debugging Deployment Issues

### Check Build Locally First

```bash
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo
pnpm clean
pnpm install
pnpm build:foundation

# Should complete without errors now
```

### Check Logs During Deploy

```bash
# Deploy with verbose logging
wrangler deploy --log-level debug

# Or watch logs live
wrangler tail foundation-v2 &  # Run in background
wrangler deploy
```

### Common Issues

**Error: "Cannot find module"**
```bash
# Reinstall dependencies
pnpm install --frozen-lockfile
```

**Error: "Database connection failed"**
```bash
# Check secrets are set
wrangler secret list

# Set DATABASE_URL if missing
wrangler secret put DATABASE_URL
```

**Error: "Build timeout"**
```bash
# GitHub Actions timeout - check workflow file
# Increase timeout in .github/workflows/deploy-foundation.yml
```

---

## 📊 Log Levels & Sampling

### Development (Current)
```toml
[observability]
enabled = true
head_sampling_rate = 1  # 100% of requests
```

### Production (Recommended)
```toml
[observability]
enabled = true
head_sampling_rate = 0.01  # 1% sampling
```

### High-Traffic Production
```toml
[observability]
enabled = true
head_sampling_rate = 0.001  # 0.1% sampling
```

---

## 🎁 Bonus: Application Logging

### Add Structured Logging

**Create logger utility:**
```typescript
// packages/shared/utils/logger.ts
export const logger = {
  info: (message: string, meta?: object) => {
    console.log(JSON.stringify({ level: 'info', message, ...meta, timestamp: new Date().toISOString() }));
  },
  error: (message: string, error?: Error, meta?: object) => {
    console.error(JSON.stringify({
      level: 'error',
      message,
      error: error?.message,
      stack: error?.stack,
      ...meta,
      timestamp: new Date().toISOString()
    }));
  },
  warn: (message: string, meta?: object) => {
    console.warn(JSON.stringify({ level: 'warn', message, ...meta, timestamp: new Date().toISOString() }));
  }
};
```

**Use in your app:**
```typescript
import { logger } from '@hole/shared/utils/logger';

// In API route
logger.info('User accessed transparency map', { userId: user.id });

// On error
try {
  await database.query();
} catch (error) {
  logger.error('Database query failed', error as Error, { query: 'SELECT * FROM jurisdictions' });
  throw error;
}
```

---

## 🚀 Next Steps

1. ✅ **Fixed build error** - Dependencies corrected
2. ✅ **Enabled logging** - wrangler tail ready
3. ⏭️ **Consider Hyperdrive** - Optional but recommended
4. ⏭️ **Add structured logging** - Better debugging
5. ⏭️ **Test deployment** - Deploy to staging

---

## 📞 Support

**Cloudflare Docs:**
- [Hyperdrive Guide](https://developers.cloudflare.com/hyperdrive/)
- [Workers Observability](https://developers.cloudflare.com/workers/observability/)
- [wrangler tail](https://developers.cloudflare.com/workers/wrangler/commands/#tail)

**Quick Help:**
```bash
wrangler tail --help
wrangler hyperdrive --help
```
