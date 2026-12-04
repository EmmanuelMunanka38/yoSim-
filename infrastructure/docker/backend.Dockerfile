FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-workspace.yaml ./
COPY backend/package.json backend/package.json
COPY packages/api-contracts/package.json packages/api-contracts/package.json
COPY mobile/package.json mobile/package.json
RUN pnpm install --no-frozen-lockfile
COPY backend backend
COPY packages/api-contracts packages/api-contracts
RUN pnpm --filter @yosim/backend build
CMD ["pnpm","--filter","@yosim/backend","start"]
