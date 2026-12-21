FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --legacy-peer-deps
COPY . .
# Build with a dummy DATABASE_URL — prerendered pages catch DB errors gracefully
ENV DATABASE_URL=postgresql://payload:payload@localhost:5432/payload
ENV PAYLOAD_SECRET=build-secret
ENV PUBLIC_SITE_URL=http://localhost:3000
RUN npm run build

FROM node:22-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
COPY --from=builder /app/payload.config.ts ./
RUN mkdir -p public/media
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "./dist/server/entry.mjs"]
