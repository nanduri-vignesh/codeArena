# Multi-stage production Dockerfile for Code Arena Backend
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S nodejs && adduser -S nodeuser -G nodejs
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app ./
USER nodeuser

EXPOSE 5000
CMD ["node", "server.js"]
