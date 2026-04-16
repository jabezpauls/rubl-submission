# API Reference

All API routes are under `/api/`. Protected routes require a valid NextAuth session cookie.

## Authentication

### POST /api/register
Create a new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response (201):**
```json
{
  "user": { "id": "cuid...", "email": "john@example.com", "name": "John Doe" }
}
```

**Errors:** 400 (missing fields), 409 (user exists), 500 (server error)

### POST /api/auth/[...nextauth]
NextAuth.js handler. Handles login, logout, session, and JWT callbacks.

**Login:** `POST /api/auth/callback/credentials` with `{ email, password }`.
**Session:** `GET /api/auth/session` returns current session.

---

## Freestyle Flow

The freestyle flow is a 3-step pipeline: build prompt → generate → (optional) refine.

### POST /api/freestyle/build-prompt
AI generates an optimized image prompt from a natural language description.

**Request:**
```json
{
  "formatPresetId": "ig-post",
  "description": "A summer sale banner with tropical vibes",
  "referenceImagesWithPurpose": [
    { "url": "http://localhost:4002/ai-image-uploads/...", "purpose": "product" }
  ],
  "styleId": "minimalist"
}
```

**Response (200):**
```json
{
  "prompt": "A vibrant summer sale Instagram post with tropical palm leaves...",
  "styleNotes": "Minimalist tropical with clean lines",
  "colorPalette": ["#FF6B35", "#004E89", "#1A936F", "#F7F7F7", "#2E2E2E"],
  "compositionNotes": "Product centered, text top and bottom",
  "suggestedTextAreas": [
    { "position": "top-center", "purpose": "headline", "suggestedStyle": "bold sans-serif, white" }
  ]
}
```

**How it works:**
1. Builds a meta-prompt using `buildFreestyleMetaPrompt()` with format specs, image purposes, and style
2. Fetches and compresses reference images (512px max, 80% quality for speed)
3. Sends meta-prompt + images to `gemini-3-pro-high` for text-only response
4. Parses JSON response into `PromptBuildResult`

### POST /api/freestyle/generate
Generate images from a crafted prompt. Creates a project and runs generation in background.

**Request:**
```json
{
  "formatPresetId": "ig-post",
  "prompt": "The full image generation prompt...",
  "referenceImagesWithPurpose": [
    { "url": "http://...", "purpose": "product" }
  ],
  "variationCount": 2,
  "model": "gemini-3-pro-image",
  "projectName": "Summer Campaign",
  "description": "Original user description",
  "stylePreset": "minimalist",
  "promptMetadata": { "...from build-prompt response..." }
}
```

**Response (200):**
```json
{
  "projectId": "cuid...",
  "generationId": "cuid...",
  "prompt": "Final prompt with quality boost and brand kit injected"
}
```

**What happens in background:**
1. Checks credits (returns 402 if insufficient)
2. Finds freestyle template by format's `templateSlug`
3. Creates Project with editor state
4. Fetches/compresses reference images at full quality
5. Loads user's default BrandKit and injects into prompt
6. Creates Generation record with status `generating`
7. Kicks off `generateVariations()` in background
8. Returns immediately with IDs

### POST /api/freestyle/refine
Refine a previous generation with conversation history.

**Request:**
```json
{
  "generationId": "cuid...",
  "instruction": "Make the background darker",
  "conversationHistory": [...]
}
```

---

## Generations

### POST /api/generations
Create a generation from the editor (slot-based or freestyle canvas).

**Request:**
```json
{
  "projectId": "cuid...",
  "templateId": "cuid-or-slug",
  "slotAssignments": {
    "slot-1": { "imageUrl": "http://...", "text": "SALE" }
  },
  "stylePreset": "photorealistic",
  "userPromptAddition": "Extra instructions",
  "variationCount": 2,
  "model": "gemini-3-pro-image",
  "canvasScreenshot": "base64...",
  "canvasDescription": "Layout description text",
  "isFreestyle": true
}
```

Two modes:
- **Freestyle editor**: When `canvasScreenshot` is provided. Uses canvas screenshot as generation reference.
- **Slot-based**: Uses `slotAssignments` with the template's `promptRules` skeleton.

**Response (200):**
```json
{
  "generationId": "cuid...",
  "prompt": "Compiled final prompt",
  "debugSections": { "subject": "...", "background": "...", "style": "..." }
}
```

### GET /api/generations
List user's generations.

**Query params:**
- `projectId` - Filter by project
- `limit` - Max results (default 50, max 100)
- `favorites` - `true` to show only favorited images

**Response (200):** Array of Generation objects with nested `images[]` and `project`.

### GET /api/generations/[id]
Get a single generation with images.

### POST /api/generations/images/[imageId]/favorite
Toggle favorite status on a generated image.

---

## Projects

### GET /api/projects
List user's projects.

### POST /api/projects
Create a new project.

**Request:**
```json
{
  "name": "My Design",
  "templateId": "cuid..."
}
```

### GET /api/projects/[id]
Get project with template and uploads.

### PATCH /api/projects/[id]
Update project name or editor state.

**Request:**
```json
{
  "name": "Updated Name",
  "editorState": { "...canvas state..." }
}
```

### DELETE /api/projects/[id]
Delete a project.

### GET /api/projects/[id]/versions
List version history for a project.

### POST /api/projects/[id]/versions
Create a version snapshot manually.

---

## Templates

### GET /api/templates
List all active templates.

### GET /api/templates/[id]
Get template definition.

### POST /api/templates/create
Create a custom template.

### PATCH /api/templates/[id]
Update template.

---

## Uploads

### POST /api/uploads/presign
Get a presigned S3 URL for client-side upload.

**Request:**
```json
{
  "filename": "photo.jpg",
  "contentType": "image/jpeg",
  "projectId": "cuid..."
}
```

**Response:**
```json
{
  "uploadUrl": "http://localhost:4002/ai-image-uploads/...",
  "key": "uploads/userId/projectId/uuid.jpg",
  "publicUrl": "http://localhost:4002/ai-image-uploads/uploads/..."
}
```

### POST /api/uploads/upload
Complete upload metadata recording.

### GET /api/uploads
List uploads for a project.

---

## Brand Kit

### GET /api/brand-kit
List user's brand kits.

### POST /api/brand-kit
Create a brand kit.

**Request:**
```json
{
  "name": "My Brand",
  "primaryColor": "#FF6B35",
  "secondaryColor": "#004E89",
  "accentColor": "#1A936F",
  "colorPalette": ["#F7F7F7"],
  "primaryFont": "Inter",
  "secondaryFont": "Merriweather",
  "voiceTone": "Professional yet approachable",
  "brandKeywords": ["innovative", "trustworthy"],
  "isDefault": true
}
```

### PATCH /api/brand-kit/[id]
Update brand kit fields.

### DELETE /api/brand-kit/[id]
Delete a brand kit.

---

## Campaigns

### GET /api/campaigns
List user's campaigns with project counts.

### POST /api/campaigns
Create a campaign.

**Request:**
```json
{
  "name": "Summer Sale 2026",
  "description": "End of season clearance",
  "brandKitId": "cuid..."
}
```

### PATCH /api/campaigns/[id]
Update campaign.

### DELETE /api/campaigns/[id]
Delete campaign (projects are unlinked, not deleted).

---

## Image Editing

### POST /api/edit/background
Background removal or replacement using AI.

**Request:**
```json
{
  "imageUrl": "http://...",
  "action": "remove",
  "replacementPrompt": "tropical beach sunset",
  "replacementColor": "#FFFFFF"
}
```

Actions: `remove`, `replace`, `blur`

### POST /api/resize
AI-powered intelligent resize (recomposition, not cropping).

**Request:**
```json
{
  "imageUrl": "http://...",
  "targetWidth": 1080,
  "targetHeight": 1920,
  "targetName": "Instagram Story"
}
```

---

## AI Copy

### POST /api/ai-copy
Generate marketing copy from a description.

**Request:**
```json
{
  "description": "Summer sale on outdoor furniture",
  "tone": "exciting",
  "platform": "instagram"
}
```

**Response:**
```json
{
  "headlines": ["Sun's Out, Savings Out!", "..."],
  "caption": "Transform your outdoor space...",
  "hashtags": ["#SummerSale", "#OutdoorLiving"],
  "ctas": ["Shop Now", "Save 40% Today"]
}
```

---

## Batch

### POST /api/batch
Start a batch generation job (parametric matrix).

**Request:**
```json
{
  "name": "A/B Test Batch",
  "basePrompt": "Professional product photo of...",
  "headlines": ["Save Big", "Limited Time"],
  "colorSchemes": ["warm sunset", "cool ocean"],
  "formatIds": ["ig-post", "fb-post"]
}
```

Total variations = headlines.length x colorSchemes.length x formatIds.length

---

## Usage & Credits

### GET /api/usage
Get current credit usage summary.

**Response:**
```json
{
  "plan": "free",
  "monthlyCredits": 20,
  "usedCredits": 5,
  "remainingCredits": 15,
  "periodStart": "2026-02-01T00:00:00.000Z",
  "periodEnd": "2026-03-03T00:00:00.000Z"
}
```

---

## Social Publishing

### GET /api/social/accounts
List connected social accounts.

### DELETE /api/social/accounts
Disconnect a social account.

### POST /api/social/publish
Publish an image to connected social platforms.

---

## Marketplace

### GET /api/marketplace
Browse published templates with search and filtering.

**Query params:** `search`, `category`, `sort` (popular, newest, name)

### PATCH /api/marketplace
Publish/unpublish a template.

---

## Teams

### GET /api/teams
List user's teams with members.

### POST /api/teams
Create a team (creator becomes owner).

**Request:**
```json
{
  "name": "Design Team",
  "slug": "design-team"
}
```

---

## Error Responses

All endpoints return errors in this shape:

```json
{ "error": "Description of what went wrong" }
```

Common status codes:
- `400` - Bad request / missing required fields
- `401` - Unauthorized (no session)
- `402` - Insufficient credits
- `404` - Resource not found
- `409` - Conflict (duplicate resource)
- `500` - Server error
