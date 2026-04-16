# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Pass API URLs at build time so Next.js rewrites are baked correctly
ARG API_URL=http://localhost:4226
ARG CRM_API_URL=http://localhost:4003
ENV API_URL=${API_URL}
ENV CRM_API_URL=${CRM_API_URL}

# Public env vars are inlined at build time by Next.js
ARG NEXT_PUBLIC_CRM_URL=http://localhost:4004
ARG NEXT_PUBLIC_STUDIO_URL=http://localhost:4000
ARG NEXT_PUBLIC_SHOW_URL=http://localhost:4009
ENV NEXT_PUBLIC_CRM_URL=${NEXT_PUBLIC_CRM_URL}
ENV NEXT_PUBLIC_STUDIO_URL=${NEXT_PUBLIC_STUDIO_URL}
ENV NEXT_PUBLIC_SHOW_URL=${NEXT_PUBLIC_SHOW_URL}

# Build the Next.js app
RUN npm run build

# Production stage
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copy only what's needed to run
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000

CMD ["node", "server.js"]
