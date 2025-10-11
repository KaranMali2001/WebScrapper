# ---------------------------
# 1. Base image
# ---------------------------
FROM node:22-bookworm-slim AS base
WORKDIR /app
ENV NODE_ENV=production

# Enable pnpm via Corepack
RUN corepack enable && corepack prepare pnpm@latest --activate

# ---------------------------
# 2. Dependencies stage
# ---------------------------
FROM base AS deps
WORKDIR /app

# Copy package files only
COPY package.json pnpm-lock.yaml ./

# Install all dependencies
RUN pnpm install --frozen-lockfile

# ---------------------------
# 3. Builder stage
# ---------------------------
FROM base AS builder
WORKDIR /app

# Copy deps + source code
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build project (esbuild)
RUN pnpm run build -- --prod

# ---------------------------
# 4. Runner stage
# ---------------------------
FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

# Install system dependencies and Playwright
RUN apt-get update && apt-get install -y \
    curl \
    dumb-init \
    && rm -rf /var/lib/apt/lists/*

# Enable pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Create non-root user BEFORE installing browsers
RUN groupadd -r app && useradd -r -g app -m app && \
    chown -R app:app /app

# Copy runtime dependencies and build output
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY package.json pnpm-lock.yaml ./

# Fix ownership of copied files
RUN chown -R app:app /app



RUN npx playwright install --with-deps chromium

# Expose port
EXPOSE 3000

# Use dumb-init for signal handling
ENTRYPOINT ["dumb-init", "--"]

# Start the server
CMD ["node", "dist/server.mjs"]