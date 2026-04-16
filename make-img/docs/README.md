# Rubl Studio Documentation

Rubl Studio is an AI-powered marketing design platform. It generates social media graphics, posters, banners, and marketing materials using AI image generation, with a full canvas editor, brand management, and multi-platform workflows.

## Documentation Index

| Document | Description |
|----------|-------------|
| [Architecture](./architecture.md) | System architecture, tech stack, infrastructure |
| [Getting Started](./getting-started.md) | Setup, installation, running locally |
| [Database Schema](./database-schema.md) | All Prisma models, relations, and indexes |
| [API Reference](./api-reference.md) | Every REST endpoint with request/response shapes |
| [Features](./features.md) | All features grouped by phase |
| [AI Pipeline](./ai-pipeline.md) | How prompts are built, images generated, and results stored |
| [Stores & State](./stores.md) | Zustand stores and client-side state management |
| [Components](./components.md) | UI component hierarchy and page structure |
| [Configuration](./configuration.md) | Environment variables, Docker, Next.js config |

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript 5
- **Database**: PostgreSQL 16 + Prisma 7
- **Storage**: MinIO (S3-compatible)
- **AI**: Gemini 3 Pro (via Anthropic-compatible API)
- **Canvas**: Konva.js + react-konva
- **State**: Zustand 5
- **UI**: shadcn/ui + Radix UI + Tailwind CSS 4
- **Auth**: NextAuth.js 4 (JWT + Credentials)
