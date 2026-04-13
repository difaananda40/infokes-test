# -- STAGE 1: Pruning (Pakai Node karena Turbo butuh Node) --
FROM node:20-alpine AS pruner
WORKDIR /app
RUN npm install -g turbo
COPY . .
RUN turbo prune web --docker

# -- STAGE 2: Installer (Balik pakai Bun) --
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

ARG NUXT_PUBLIC_API_BASE
ENV NUXT_PUBLIC_API_BASE=$NUXT_PUBLIC_API_BASE

RUN bunx turbo build --filter=web

# -- STAGE 4: Runner (Nitro Nuxt paling stabil di Node) --
FROM node:20-slim AS runner
WORKDIR /app
COPY --from=builder /app/apps/web/.output ./.output

ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
