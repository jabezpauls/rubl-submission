# Getting Started

## Prerequisites

- Node.js 22+
- Docker & Docker Compose
- npm

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Start infrastructure

PostgreSQL and MinIO run via Docker Compose:

```bash
docker compose up -d postgres minio createbucket
```

This starts:
- **PostgreSQL** on `localhost:4001` (user: `postgres`, password: `postgres`, db: `ai_image`)
- **MinIO** API on `localhost:4002`, Console on `localhost:4003` (user: `minioadmin`, password: `minioadmin`)
- **createbucket** init container creates the `ai-image-uploads` bucket with public read access

### 3. Configure environment

Create `.env` in the project root:

```env
# AI API (required for image generation)
AI_API_BASE_URL=https://your-ai-api-endpoint/v1/messages
AI_API_KEY=your-api-key

# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:4001/ai_image

# S3 / MinIO
S3_ENDPOINT=http://localhost:4002
S3_ACCESS_KEY=minioadmin
S3_SECRET_KEY=minioadmin
S3_BUCKET=ai-image-uploads
S3_PUBLIC_URL=http://localhost:4002/ai-image-uploads

# Auth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=dev-secret-change-in-production
```

### 4. Generate Prisma client and push schema

```bash
npx prisma generate
npx prisma db push
```

### 5. Seed templates

```bash
npx prisma db seed
```

This loads all template JSON files from `src/data/templates/` into the database.

### 6. Start the dev server

```bash
npm run dev
```

App runs at **http://localhost:3000**.

## Docker Compose (Full Stack)

To run everything in Docker including the app:

```bash
docker compose up -d
```

The app will be available at **http://localhost:4000**. The Docker app container uses internal hostnames (`postgres:5432`, `minio:9000`) for service communication.

## First Use

1. Go to http://localhost:3000/register and create an account
2. Login at http://localhost:3000/login
3. You'll land on the dashboard
4. Click "Start Creating" or pick a template to begin

## Common Issues

**Port 3000 already in use**: Next.js will auto-switch to 3001. Or kill the existing process.

**`.next/dev/lock` error**: Another dev server is running. Kill it with `pkill -f "next dev"` and remove the lock file.

**Database connection refused**: Make sure Docker postgres is running on port 4001: `docker compose ps`.

**Templates not found**: Run `npx prisma db seed` to populate the template table.
