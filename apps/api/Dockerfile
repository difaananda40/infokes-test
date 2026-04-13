# -- STAGE 1: Pruning --
FROM node:20-alpine AS pruner
WORKDIR /app
RUN npm install -g turbo
COPY . .
RUN turbo prune api --docker

# -- STAGE 2: Installer --
FROM oven/bun:1.3 AS installer
WORKDIR /app
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/bun.lock ./bun.lock
RUN bun install --frozen-lockfile

# -- STAGE 3: Builder --
FROM oven/bun:1.3 AS builder
WORKDIR /app
COPY --from=installer /app/ .
COPY --from=pruner /app/out/full/ .
RUN bunx turbo build --filter=api

# ... (stage pruner, installer, builder tetap sama)

# -- STAGE 4: Runner --
FROM oven/bun:1.3-slim AS runner
WORKDIR /app

# 1. Ambil hasil build (untuk running server)
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/apps/api/package.json .
COPY --from=builder /app/apps/api/drizzle.config.ts .

# 2. SALIN FOLDER SRC (Penting agar drizzle-kit bisa baca schema.ts)
COPY --from=builder /app/apps/api/src ./src

RUN bun add drizzle-kit

ENV NODE_ENV=production
EXPOSE 4000

# Jalankan push (membaca folder src) lalu jalankan server (membaca folder dist)
CMD ["bun", "dist/index.js"]
