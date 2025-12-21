# Workers Deployment Guide - NOT Containers!

## ⚠️ CRITICAL: These are Workers Sites, NOT Containers

Your apps are configured as **Cloudflare Workers with static assets**, NOT containers.

## 🚫 The Container Confusion

**DO NOT deploy from:**
```bash
/Volumes/HOLE-RAID-DRIVE/Projects/HOLE-CF-Dev-Container/
# ❌ This has a container wrangler.toml - WRONG!
```

**ALWAYS deploy from:**
```bash
/Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo/apps/*/
# ✅ These have Workers wrangler.toml - CORRECT!
```

---

## ✅ Correct Deployment Process

### Step 1: Navigate to Monorepo

```bash
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo
```

### Step 2: Build the App

```bash
# Foundation
pnpm build:foundation

# OR TheHoleTruth
pnpm build:theholetruth
```

### Step 3: Deploy to Workers

```bash
# Foundation
cd apps/foundation-v2
wrangler deploy

# TheHoleTruth
cd apps/theholetruth-v2
wrangler deploy
```

**Expected output:**
```
Total Upload: XX.XX KiB / gzip: XX.XX KiB
Uploaded theholefoundation-org-active (X.XX sec)
Deployed theholefoundation-org-active triggers (X.XX sec)
  https://theholefoundation-org-active.YOUR-SUBDOMAIN.workers.dev
Current Version ID: XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
```

---

## 🔍 How to Verify You're Deploying Workers (Not Containers)

### Check Your Current Directory

```bash
pwd
# Should show: /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo/apps/foundation-v2
# NOT: /Volumes/HOLE-RAID-DRIVE/Projects/HOLE-CF-Dev-Container
```

### Check wrangler.toml

```bash
grep -E "(containers|container)" wrangler.toml
# Should return NOTHING
# If it shows [[containers]] - YOU'RE IN THE WRONG DIRECTORY!
```

### Verify Your Config

```bash
head -20 wrangler.toml
```

**Should see:**
```toml
name = "theholefoundation-org-active"  # or "theholetruth-org-active"
main = "dist/server/worker-hono.mjs"
compatibility_date = "2025-12-03"
compatibility_flags = ["nodejs_compat"]

account_id = "1a25a792e801e687b9fe4932030cf6a6"

[assets]
directory = "./dist/spa"
```

**Should NOT see:**
```toml
[[containers]]  # ❌ This means you're deploying a container!
```

---

## 📊 Workers vs Containers - The Difference

### Cloudflare Workers (What You Want)

```toml
# wrangler.toml
name = "my-worker"
main = "dist/server/worker.mjs"

[assets]
directory = "./dist/spa"
```

**Deploy:** `wrangler deploy`
**URL:** `https://my-worker.SUBDOMAIN.workers.dev`
**Platform:** Cloudflare Workers (serverless)

### Cloudflare Container (What You DON'T Want)

```toml
# wrangler.toml
name = "my-container"
[[containers]]
image = "registry.cloudflare.com/..."
```

**Deploy:** `wrangler deploy` (but creates container)
**Platform:** Cloudflare Containers (Beta)
**Not what you want!**

---

## 🚀 Complete Deployment Checklist

### Foundation App

```bash
# 1. Navigate
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo

# 2. Verify location
pwd  # Should end with: hole-foundation-monorepo

# 3. Build
pnpm build:foundation

# 4. Navigate to app
cd apps/foundation-v2

# 5. Verify config
head -10 wrangler.toml
# Should show: name = "theholefoundation-org-active"
# Should NOT show: [[containers]]

# 6. Deploy
wrangler deploy

# 7. Verify deployment
# Look for: https://theholefoundation-org-active.*.workers.dev
# NOT: container deployment messages
```

### TheHoleTruth App

```bash
# 1. Navigate
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo

# 2. Build
pnpm build:theholetruth

# 3. Navigate to app
cd apps/theholetruth-v2

# 4. Verify config
head -10 wrangler.toml
# Should show: name = "theholetruth-v2-1"
# Should NOT show: [[containers]]

# 5. Deploy
wrangler deploy
```

---

## 🐛 Troubleshooting

### "Deploying to container instead of Worker"

**Problem:** You're running `wrangler deploy` from the dev container directory

**Solution:**
```bash
# Check where you are
pwd

# If you see: /HOLE-CF-Dev-Container/
# You're in the WRONG place!

# Go to monorepo
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo/apps/foundation-v2

# Then deploy
wrangler deploy
```

### "Container deployment detected"

**Check wrangler.toml:**
```bash
cat wrangler.toml | grep -A 3 "container"
```

If you see `[[containers]]` - **you're in the wrong directory!**

### "Worker name doesn't match"

**Verify you're deploying the right app:**

```bash
# Foundation should show:
grep "^name" wrangler.toml
# Output: name = "theholefoundation-org-active"

# TheHoleTruth should show:
grep "^name" wrangler.toml
# Output: name = "theholetruth-v2-1"
```

---

## 📝 Quick Reference

### Foundation

```bash
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo
pnpm build:foundation
cd apps/foundation-v2
wrangler deploy
```

### TheHoleTruth

```bash
cd /Volumes/HOLE-RAID-DRIVE/Projects/hole-foundation-monorepo
pnpm build:theholetruth
cd apps/theholetruth-v2
wrangler deploy
```

### Deploy with Environment

```bash
# Staging
wrangler deploy --env staging

# Preview
wrangler deploy --env preview

# Test (TheHoleTruth only)
wrangler deploy --env test
```

---

## ✅ Success Indicators

**You're deploying Workers correctly if you see:**

1. ✅ Deployment URL ends with `.workers.dev`
2. ✅ No mention of "container" in deployment output
3. ✅ Shows "Uploaded [worker-name]"
4. ✅ Shows "Worker Startup Time"
5. ✅ Can access via `https://WORKER-NAME.SUBDOMAIN.workers.dev`

**You're deploying containers (WRONG) if you see:**

1. ❌ Mentions "container deployment"
2. ❌ References to Docker images
3. ❌ Container instance startup messages
4. ❌ Running from `/HOLE-CF-Dev-Container/` directory

---

## 🎯 Remember

- **Dev Container** = Container deployment (for development environment)
- **Monorepo Apps** = Workers deployment (for production sites)

Always deploy from **monorepo app directories**, never from dev container!
