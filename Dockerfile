# ==============================================
# HOLE Foundation Monorepo - Multi-stage Build
# ==============================================
# Builds both foundation-v2 and theholetruth-v2
# for deployment to Cloudflare Containers
# ==============================================

FROM node:20-alpine AS base

# Install pnpm
RUN corepack enable && corepack prepare pnpm@8.15.0 --activate

# Set working directory
WORKDIR /app

# Copy workspace configuration
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./

# ==============================================
# Dependencies stage
# ==============================================
FROM base AS dependencies

# Copy all package.json files
COPY apps/foundation-v2/package.json ./apps/foundation-v2/
COPY apps/theholetruth-v2/package.json ./apps/theholetruth-v2/
COPY packages/shared/package.json ./packages/shared/
COPY packages/tailgrids-components/package.json ./packages/tailgrids-components/
COPY packages/transparency-database/package.json ./packages/transparency-database/

# Install all dependencies
RUN pnpm install --frozen-lockfile

# ==============================================
# Builder stage
# ==============================================
FROM base AS builder

# Copy dependencies from previous stage
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/apps ./apps
COPY --from=dependencies /app/packages ./packages

# Copy source code
COPY apps ./apps
COPY packages ./packages

# Build all packages and apps
RUN pnpm -r build

# ==============================================
# Production stage
# ==============================================
FROM node:20-alpine AS production

# Install curl for healthchecks
RUN apk add --no-cache curl

WORKDIR /app

# Copy built apps
COPY --from=builder /app/apps/foundation-v2/dist ./apps/foundation-v2/dist
COPY --from=builder /app/apps/theholetruth-v2/dist ./apps/theholetruth-v2/dist

# Copy package files for production
COPY --from=builder /app/apps/foundation-v2/package.json ./apps/foundation-v2/
COPY --from=builder /app/apps/theholetruth-v2/package.json ./apps/theholetruth-v2/
COPY package.json ./

# Install production dependencies only
RUN corepack enable && corepack prepare pnpm@8.15.0 --activate && \
    pnpm install --prod --frozen-lockfile

# Create a simple server to host both apps
COPY <<'EOF' /app/server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Serve foundation-v2 on port 8082 (or subdomain)
const foundationApp = express();
foundationApp.use(express.static(path.join(__dirname, 'apps/foundation-v2/dist/spa')));
foundationApp.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'apps/foundation-v2/dist/spa/index.html'));
});

// Serve theholetruth-v2 on port 8083 (or subdomain)
const truthApp = express();
truthApp.use(express.static(path.join(__dirname, 'apps/theholetruth-v2/dist/spa')));
truthApp.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'apps/theholetruth-v2/dist/spa/index.html'));
});

// Main app routes based on subdomain or path
app.use((req, res, next) => {
  const host = req.headers.host || '';

  // Route by subdomain or path
  if (host.startsWith('foundation') || req.path.startsWith('/foundation')) {
    foundationApp(req, res, next);
  } else if (host.startsWith('truth') || req.path.startsWith('/truth')) {
    truthApp(req, res, next);
  } else {
    // Default to foundation
    foundationApp(req, res, next);
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`HOLE Foundation apps running on port ${PORT}`);
  console.log(`Foundation: http://localhost:${PORT}/`);
  console.log(`TheHoleTruth: http://localhost:${PORT}/truth`);
});
EOF

# Expose ports
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8080/health || exit 1

# Start the server
CMD ["node", "server.js"]
