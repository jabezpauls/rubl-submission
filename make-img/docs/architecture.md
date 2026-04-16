# Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────┐
│                        Browser                          │
│  React 19 + Konva Canvas + Zustand Stores              │
└──────────────┬──────────────────────────────────────────┘
               │ HTTP
┌──────────────▼──────────────────────────────────────────┐
│              Next.js 16 App Router                      │
│  ┌────────────┐  ┌────────────┐  ┌──────────────────┐  │
│  │ Pages/     │  │ API Routes │  │ Server Actions   │  │
│  │ Layouts    │  │ /api/*     │  │ (requireAuth)    │  │
│  └────────────┘  └──────┬─────┘  └──────────────────┘  │
│                         │                               │
│  ┌──────────────────────▼───────────────────────────┐  │
│  │              Business Logic Layer                 │  │
│  │  ai-client / prompt-compiler / brand-kit-injector │  │
│  │  freestyle-prompt-builder / usage / image-utils   │  │
│  └──────┬──────────────┬────────────────┬───────────┘  │
│         │              │                │               │
│  ┌──────▼─────┐ ┌──────▼─────┐ ┌───────▼──────┐       │
│  │ Prisma ORM │ │ S3 Client  │ │ AI API       │       │
│  │ (pg)       │ │ (aws-sdk)  │ │ (fetch)      │       │
│  └──────┬─────┘ └──────┬─────┘ └───────┬──────┘       │
└─────────┼──────────────┼───────────────┼───────────────┘
          │              │               │
   ┌──────▼─────┐ ┌──────▼─────┐ ┌──────▼──────────────┐
   │ PostgreSQL │ │   MinIO    │ │ External AI API     │
   │ :4001      │ │   :4002    │ │ api.jabezpaul.tech  │
   └────────────┘ └────────────┘ └─────────────────────┘
```

## Directory Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (app)/                    # Authenticated routes (sidebar layout)
│   │   ├── create/               # Freestyle creation wizard
│   │   ├── dashboard/            # User dashboard
│   │   ├── editor/[projectId]/   # Canvas editor
│   │   ├── templates/            # Template browser
│   │   ├── projects/             # Project list
│   │   ├── history/              # Generation history
│   │   ├── brand-kit/            # Brand identity manager
│   │   ├── campaigns/            # Campaign grouping
│   │   ├── batch/                # Batch generation
│   │   ├── marketplace/          # Template marketplace
│   │   ├── teams/                # Team collaboration
│   │   └── template-builder/     # Custom template creator
│   ├── (auth)/                   # Login & register pages
│   └── api/                      # REST API endpoints
├── components/
│   ├── create/                   # Creation wizard components
│   ├── editor/                   # Canvas editor components
│   ├── layout/                   # Sidebar, header, usage badge
│   └── ui/                       # shadcn/ui primitives
├── stores/                       # Zustand state stores
├── lib/                          # Shared utilities & business logic
├── types/                        # TypeScript type definitions
└── data/templates/               # Template JSON definitions
```

## Key Architectural Decisions

### Background Generation
Image generation runs asynchronously. The API returns immediately with a `generationId`, and the client polls `GET /api/generations?projectId=` for status updates. This prevents HTTP timeouts on long AI calls (up to 5 minutes per variation).

### Dual Template System
Two creation modes share the same `Template` model:
- **Freestyle**: No slots. User describes what they want, AI builds a prompt, then generates.
- **Slot-based**: Template defines image/text slots. User fills slots, prompt compiler assembles them.

### Brand Kit Injection
Brand kits are appended to prompts at generation time via `injectBrandKit()`. This happens transparently — the user's brand colors, fonts, and voice are always applied when a default brand kit exists.

### Credit System
Every generation deducts credits from the user's subscription. Credits are tracked per-variation in `UsageRecord`. The period auto-resets every 30 days.

### Image Pipeline
1. User uploads reference images to MinIO via presigned URLs
2. At generation time, images are fetched and compressed with Sharp.js
3. Compressed images are base64-encoded and sent to the AI API
4. Generated images are decoded from base64, uploaded to MinIO
5. Public URLs are stored in `GenerationImage` records

## Technology Choices

| Concern | Choice | Why |
|---------|--------|-----|
| Database | PostgreSQL + Prisma | Relational data, JSON columns for flexible state |
| Storage | MinIO (S3-compatible) | Self-hosted, works locally, production-ready |
| Auth | NextAuth.js (JWT) | Simple credentials auth, JWT for serverless-friendly sessions |
| Canvas | Konva.js | Performant 2D canvas with React bindings, supports layers |
| State | Zustand | Minimal boilerplate, works with Next.js SSR |
| AI | Gemini 3 Pro | Image generation + text understanding in one model |
| Styling | Tailwind CSS 4 + shadcn/ui | Consistent design system, dark mode support |
