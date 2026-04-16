# Database Schema

PostgreSQL database managed by Prisma ORM. The Prisma client is generated to `src/generated/prisma/`.

## Entity Relationship Diagram

```
User ──┬── Account (OAuth)
       ├── Session
       ├── Project ──┬── Upload
       │             ├── Generation ── GenerationImage
       │             └── ProjectVersion
       ├── BrandKit
       ├── Campaign ── Project
       ├── BatchJob ── Generation
       ├── Subscription
       ├── UsageRecord
       ├── SocialAccount
       └── TeamMember ── Team
```

## Models

### User
Core user record. All resources are scoped to a user.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| name | String? | Display name |
| email | String | Unique, required |
| password | String? | bcrypt hash (12 rounds) |
| image | String? | Avatar URL |
| createdAt | DateTime | Auto |
| updatedAt | DateTime | Auto |

**Relations**: accounts, sessions, projects, uploads, generations, brandKits, campaigns, batchJobs, subscription, usageRecords, socialAccounts, teamMembers

### Template
Design template definitions. System templates are seeded from JSON files.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| slug | String | Unique identifier (e.g. `freestyle-ig-post-v1`) |
| name | String | Display name |
| description | String? | |
| category | String | `freestyle`, `social`, `marketing`, `print` |
| version | Int | Template version, default 1 |
| isSystem | Boolean | True for seeded templates |
| creatorId | String? | User ID for custom templates |
| thumbnail | String? | Preview image URL |
| canvasWidth | Int | Canvas pixel width |
| canvasHeight | Int | Canvas pixel height |
| definition | Json | Full template definition (slots, promptRules, stylePresets) |
| tags | String[] | Searchable tags |
| isActive | Boolean | Soft delete |
| isPublished | Boolean | Marketplace visibility |
| usageCount | Int | How many times used |

**Indexes**: `[category]`, `[isSystem, isActive]`

### Project
A user's design project. Links to a template and stores canvas state.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| name | String | Project name |
| userId | String | Owner |
| templateId | String | Which template |
| campaignId | String? | Optional campaign grouping |
| editorState | Json? | Full canvas state (overlays, slot assignments, references) |

**Relations**: user, template, campaign, uploads, generations, versions

### Upload
User-uploaded files stored in S3/MinIO.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| userId | String | Uploader |
| projectId | String? | Associated project |
| filename | String | Original filename |
| mimeType | String | e.g. `image/png` |
| fileSize | Int | Bytes |
| s3Key | String | S3 object key |
| s3Url | String | Public URL |
| width | Int? | Image dimensions |
| height | Int? | |
| slotId | String? | Which template slot |
| role | String? | `product`, `background`, `style`, etc. |
| regions | Json? | User-defined crop/focus regions |

### Generation
An AI image generation job. Tracks status and stores the prompt used.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| userId | String | Who generated |
| projectId | String? | Associated project |
| templateId | String | Template used |
| prompt | Text | Final compiled prompt sent to AI |
| promptDebug | Json? | Debug info (original description, sections, metadata) |
| model | String | AI model used (default: `gemini-3-pro-image`) |
| stylePreset | String? | Selected style |
| status | String | `pending`, `generating`, `completed`, `error` |
| errorMessage | String? | Error details if failed |
| variationCount | Int | Requested variations (1-4) |
| completedCount | Int | Successfully generated |
| parentGenerationId | String? | For resize chains |
| resizeBatchId | String? | Resize batch grouping |
| batchJobId | String? | Batch job reference |

**Indexes**: `[userId]`, `[projectId]`, `[status]`, `[resizeBatchId]`, `[batchJobId]`

### GenerationImage
Individual generated image from a generation job.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| generationId | String | Parent generation |
| variationIdx | Int | 0-based variation index |
| s3Key | String | S3 object key |
| s3Url | String | Public URL |
| width | Int? | |
| height | Int? | |
| isSelected | Boolean | User selected this as primary |
| isFavorite | Boolean | Starred by user |
| rating | Int? | User rating |

### BrandKit
Brand identity settings injected into generation prompts.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| userId | String | Owner |
| name | String | Kit name |
| isDefault | Boolean | Auto-applied to generations |
| logoUrl | String? | Logo image URL |
| logoS3Key | String? | Logo S3 key |
| primaryColor | String? | Hex color |
| secondaryColor | String? | Hex color |
| accentColor | String? | Hex color |
| colorPalette | String[] | Additional colors |
| primaryFont | String? | Heading font |
| secondaryFont | String? | Body font |
| voiceTone | String? | Brand voice description |
| brandKeywords | String[] | Brand attribute tags |

### Campaign
Groups related projects together for marketing campaigns.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| userId | String | Owner |
| name | String | Campaign name |
| description | String? | |
| status | String | `active`, `completed`, `archived` |
| brandKitId | String? | Associated brand kit |

**Relations**: user, projects

### ProjectVersion
Snapshot of project state. Auto-created after each successful generation.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| projectId | String | Parent project |
| version | Int | Sequential version number |
| label | String? | e.g. "Generation #1" |
| editorState | Json | Full editor state snapshot |
| thumbnailUrl | String? | Preview thumbnail |
| generationId | String? | Which generation created this version |

### BatchJob
Batch generation job for parametric variations (headlines x colors x formats).

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| userId | String | Owner |
| name | String | Job name |
| status | String | `pending`, `running`, `completed`, `error` |
| basePrompt | Text | Base prompt template |
| parameters | Json | `{ headlines: [], colorSchemes: [], formatIds: [] }` |
| totalVariations | Int | Cartesian product count |
| completedCount | Int | Completed so far |

**Relations**: user, generations

### Subscription
User subscription plan with credit limits.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| userId | String | Unique per user |
| plan | String | `free`, `pro`, `enterprise` |
| status | String | `active`, `canceled`, `past_due` |
| monthlyCredits | Int | Credit limit (free=20, pro=500, enterprise=5000) |
| stripeCustomerId | String? | For payment integration |
| stripeSubscriptionId | String? | |
| currentPeriodStart | DateTime | Period start |
| currentPeriodEnd | DateTime | Period end (30 days from start) |

### UsageRecord
Credit usage tracking. One record per deduction event.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| userId | String | |
| action | String | `generation`, `resize`, `batch_item`, `background_edit` |
| credits | Int | Credits consumed (default 1) |
| metadata | Json? | Additional context |
| generationId | String? | Associated generation |

**Indexes**: `[userId]`, `[userId, createdAt]`

### SocialAccount
Connected social media accounts for publishing.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| userId | String | |
| platform | String | `meta`, `linkedin`, `x` |
| platformId | String | Platform-specific user ID |
| name | String | Account display name |
| accessToken | Text | OAuth access token |
| refreshToken | Text? | OAuth refresh token |
| tokenExpiry | DateTime? | |
| scopes | String[] | Granted permissions |
| avatarUrl | String? | |

**Unique**: `[userId, platform, platformId]`

### Team
Team workspace for collaboration.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| name | String | Team name |
| slug | String | Unique URL slug |
| avatarUrl | String? | |
| brandKitId | String? | Shared brand kit |

**Relations**: members

### TeamMember
Team membership with role-based access.

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| teamId | String | |
| userId | String | |
| role | String | `owner`, `admin`, `member` |

**Unique**: `[teamId, userId]`
