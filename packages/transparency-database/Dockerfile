# ============================================
# HOLE Web Development Lab - Production Container
# ============================================
# Production-ready container for Cloudflare deployment
# Integrates with Cloudflare Secrets Store (beta)
#
# Architecture: linux/amd64 (required by Cloudflare)
#
# Build: docker build -t hole-web-design-system .
# Run: docker run -p 8082:8082 -p 8083:8083 hole-web-design-system

# ============================================
# Stage 1: Build
# ============================================
FROM node:22-bookworm-slim AS builder

# Install build dependencies
RUN apt-get update && apt-get install -y \
    git \
    curl \
    python3 \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Enable corepack for pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Set working directory
WORKDIR /app

# Set up pnpm
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

# Copy package files for dependency installation
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY apps/foundation-v2/package.json ./apps/foundation-v2/
COPY apps/theholetruth-v2/package.json ./apps/theholetruth-v2/
COPY packages/tailgrids-components/package.json ./packages/tailgrids-components/
COPY packages/transparency-database/package.json ./packages/transparency-database/ 2>/dev/null || true

# Install dependencies with cache
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --frozen-lockfile

# Copy all source code
COPY . .

# Build shared packages first
RUN cd packages/tailgrids-components && pnpm build

# Build all apps for production
RUN cd apps/foundation-v2 && pnpm build
RUN cd apps/theholetruth-v2 && pnpm build

# ============================================
# Stage 2: Production Runtime
# ============================================
FROM node:22-bookworm-slim AS runner

# Install runtime dependencies
RUN apt-get update && apt-get install -y \
    curl \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Enable corepack for pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Install wrangler for Cloudflare integration
RUN npm install -g wrangler@latest

# Set working directory
WORKDIR /app

# Set up pnpm
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

# Create directory structure
RUN mkdir -p foundation-v2 theholetruth-v2

# Copy built applications from builder
COPY --from=builder /app/apps/foundation-v2/dist ./foundation-v2/dist
COPY --from=builder /app/apps/theholetruth-v2/dist ./theholetruth-v2/dist

# Copy server code
COPY --from=builder /app/apps/foundation-v2/server ./foundation-v2/server
COPY --from=builder /app/apps/theholetruth-v2/server ./theholetruth-v2/server

# Copy package.json and node_modules for production
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/foundation-v2/node_modules ./foundation-v2/node_modules
COPY --from=builder /app/apps/theholetruth-v2/node_modules ./theholetruth-v2/node_modules
COPY --from=builder /app/apps/foundation-v2/package.json ./foundation-v2/
COPY --from=builder /app/apps/theholetruth-v2/package.json ./theholetruth-v2/

# Copy wrangler configuration for Secrets Store binding
COPY wrangler.toml ./

# Set production environment
ENV NODE_ENV=production

# Expose ports
# foundation-v2: 8082
# theholetruth-v2: 8083
EXPOSE 8082 8083

# Health check for foundation-v2
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
    CMD curl -f http://localhost:8082/health || curl -f http://localhost:8082/ || exit 1

# Create startup script that starts both apps
RUN echo '#!/bin/bash\n\
echo "Starting HOLE Web Design System..."\n\
echo "Foundation-v2 will be available at http://localhost:8082"\n\
echo "TheHoleTruth-v2 will be available at http://localhost:8083"\n\
\n\
# Start foundation-v2 in background\n\
cd /app/foundation-v2 && pnpm start &\n\
FOUNDATION_PID=$!\n\
\n\
# Start theholetruth-v2 in background\n\
cd /app/theholetruth-v2 && pnpm start &\n\
THEHOLETRUTH_PID=$!\n\
\n\
# Wait for both processes\n\
wait $FOUNDATION_PID $THEHOLETRUTH_PID\n\
' > /app/start.sh && chmod +x /app/start.sh

# Start both applications
CMD ["/app/start.sh"]
