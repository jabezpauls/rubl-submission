# Configuration

## Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `AI_API_BASE_URL` | Yes | AI API endpoint for image generation | `https://api.example.com/v1/messages` |
| `AI_API_KEY` | Yes | API key for AI service | `sk-...` |
| `DATABASE_URL` | Yes | PostgreSQL connection string | `postgresql://user:pass@localhost:4001/ai_image` |
| `S3_ENDPOINT` | Yes | MinIO/S3 API endpoint | `http://localhost:4002` |
| `S3_ACCESS_KEY` | Yes | S3 access key | `minioadmin` |
| `S3_SECRET_KEY` | Yes | S3 secret key | `minioadmin` |
| `S3_BUCKET` | Yes | S3 bucket name | `ai-image-uploads` |
| `S3_PUBLIC_URL` | Yes | Public URL prefix for uploaded files | `http://localhost:4002/ai-image-uploads` |
| `S3_INTERNAL_URL` | No | Internal URL for cross-container access | `http://minio:9000/ai-image-uploads` |
| `S3_REGION` | No | S3 region (default: `us-east-1`) | `us-east-1` |
| `NEXTAUTH_URL` | Yes | Base URL for NextAuth | `http://localhost:3000` |
| `NEXTAUTH_SECRET` | Yes | JWT signing secret | Random string |
| `AI_API_DEFAULT_MODEL` | No | Default AI model | `gemini-3-pro-image` |

## Docker Compose Services

| Service | Image | Ports | Purpose |
|---------|-------|-------|---------|
| app | `Dockerfile.dev` | 4000 → 3000 | Next.js dev server |
| postgres | `postgres:16-alpine` | 4001 → 5432 | Database |
| minio | `minio/minio:latest` | 4002 → 9000 (API), 4003 → 9001 (Console) | Object storage |
| createbucket | `minio/mc:latest` | - | Init container: creates bucket with public read |

### Port Mapping

When running locally (outside Docker):
- App: `http://localhost:3000`
- PostgreSQL: `localhost:4001`
- MinIO API: `http://localhost:4002`
- MinIO Console: `http://localhost:4003`

When running inside Docker:
- App → PostgreSQL: `postgres:5432`
- App → MinIO: `minio:9000`
- Browser → App: `http://localhost:4000`

### Volumes

- `postgres_data` - PostgreSQL data persistence
- `minio_data` - MinIO object storage persistence

## Next.js Configuration

**File:** `next.config.ts`

```typescript
{
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "4002" },
      { protocol: "http", hostname: "minio", port: "9000" },
    ],
  },
  turbopack: {},
  webpack: (config) => {
    // Required for Konva.js SSR compatibility
    config.externals = [...(config.externals || []), { canvas: "canvas" }];
    return config;
  },
}
```

- **remotePatterns**: Allows Next.js Image component to load from MinIO (both local and Docker hostnames)
- **turbopack**: Enabled for faster dev builds
- **webpack.externals**: Excludes `canvas` package (Konva's Node.js dependency) from server bundle

## Prisma Configuration

**File:** `prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}
```

- Client generated to `src/generated/prisma/` (not `node_modules`)
- Uses `@prisma/adapter-pg` with `pg` Pool for connection (not Prisma's built-in driver)
- Connection URL from `DATABASE_URL` env var

**Seed script:** `prisma/seed.ts` — Loads template JSON files from `src/data/templates/` and upserts them into the Template table.

## Tailwind CSS

**File:** `tailwind.config.ts`

Uses Tailwind CSS 4 with PostCSS integration. Theme extends with:
- CSS variable-based color system for light/dark mode
- Custom `sidebar` color tokens
- shadcn/ui compatible design tokens

## TypeScript

**File:** `tsconfig.json`

- Path alias: `@/*` → `src/*`
- Target: ES2017
- Module: ESNext
- Strict mode enabled

## Authentication

**File:** `src/lib/auth.ts`

- Provider: Credentials (email + password)
- Strategy: JWT (not database sessions)
- Password hashing: bcrypt with 12 rounds
- Session contains: `{ user: { id, email, name, image } }`
- Custom sign-in page: `/login`

**Protected routes:** All routes under `(app)/` group call `requireAuth()` in the layout, which redirects to `/login` if no session.
