# AI Pipeline

How images go from a user's description to a generated design.

## Overview

```
User Description ──> Meta-Prompt ──> AI (text) ──> Crafted Prompt
                                                        │
                     Brand Kit Injection ◄───────────────┤
                                                        │
                     Quality Boost ◄────────────────────┤
                                                        │
Crafted Prompt + Reference Images ──> AI (image) ──> Base64 PNG
                                                        │
                     Upload to S3 ◄─────────────────────┤
                                                        │
                     GenerationImage record ◄───────────┘
```

## Step 1: Prompt Building

**Endpoint:** `POST /api/freestyle/build-prompt`
**Library:** `src/lib/freestyle-prompt-builder.ts`

The user provides:
- A natural language description ("summer sale banner with tropical vibes")
- A format preset (Instagram Post, 1080x1080)
- Optional reference images with purpose tags (product, style, brand-asset, background, other)
- Optional style preset (minimalist, cinematic, etc.)

The system builds a **meta-prompt** — a prompt that tells the AI to write an image generation prompt. This meta-prompt includes:

1. **Format context**: dimensions, aspect ratio, platform name
2. **Image purpose descriptions**: categorized instructions per image type
   - Product images: "MUST feature this exact product prominently"
   - Brand assets: "MUST incorporate these exact brand elements"
   - Style references: "Match the color palette and mood"
   - Background images: "Use as the background scene"
3. **Style modifier**: injected from `style-library.ts` if selected
4. **Output format**: JSON with prompt, styleNotes, colorPalette, compositionNotes, suggestedTextAreas

The meta-prompt is sent to `gemini-3-pro-high` (text-focused model). Reference images are compressed to 512px/80% quality for speed.

## Step 2: Prompt Review

The AI returns a JSON response parsed by `parsePromptResponse()`:

```json
{
  "prompt": "A vibrant 1080x1080 Instagram post design featuring...",
  "styleNotes": "Tropical minimalist with clean geometry",
  "colorPalette": ["#FF6B35", "#004E89", "#1A936F", "#F7F7F7", "#2E2E2E"],
  "compositionNotes": "Product centered, palm leaf borders, text top/bottom",
  "suggestedTextAreas": [
    { "position": "top-center", "purpose": "headline", "suggestedStyle": "bold sans-serif" }
  ]
}
```

The user can edit the prompt before proceeding.

## Step 3: Image Generation

**Endpoint:** `POST /api/freestyle/generate` or `POST /api/generations`
**Library:** `src/lib/ai-client.ts`

### Prompt Assembly

The final prompt is assembled from:
1. **Crafted prompt** from Step 2
2. **Asset instructions** (if product/brand images exist): "You MUST incorporate these EXACT images"
3. **Quality boost** from template: "high resolution, sharp details, professional quality"
4. **Brand kit** (if user has a default brand kit): colors, fonts, voice, keywords appended

### Image Processing

Reference images are fetched and compressed using Sharp.js:
- Full quality for generation (vs. 512px for prompt building)
- Converted to base64
- Sorted by purpose: product → brand-asset → background → style → other

### AI Request

```typescript
{
  model: "gemini-3-pro-image",
  max_tokens: 8192,
  messages: [{
    role: "user",
    content: [
      { type: "image", source: { type: "base64", media_type: "image/jpeg", data: "..." } },
      { type: "image", source: { type: "base64", media_type: "image/png", data: "..." } },
      { type: "text", text: "Final prompt with brand kit and quality boost..." }
    ]
  }]
}
```

### Retry Logic

- 3 attempts max
- Exponential backoff: 2s, 4s between retries
- 5 minute timeout per attempt
- Only retries on timeout/connection errors, not API errors

## Step 4: Result Storage

For each variation (1-4 per generation):
1. Extract base64 image from AI response
2. Decode to Buffer
3. Upload to MinIO: `generations/{userId}/{generationId}/{uuid}.png`
4. Create `GenerationImage` record with S3 URL
5. Update `Generation.completedCount`

After all variations complete:
- Set `Generation.status` to `completed` (or `error` if all failed)
- Deduct credits via `deductCredits(userId, "generation", count)`
- Auto-create `ProjectVersion` snapshot

## Slot-Based Generation (Alternative Path)

For template-based projects, the prompt compiler (`src/lib/prompt-compiler.ts`) builds the prompt differently:

1. Template defines a **skeleton** with placeholders: `{{subject_description}}`, `{{background_description}}`, `{{text_overlay}}`, `{{style_modifier}}`, `{{composition}}`
2. Slot assignments are analyzed:
   - Image slots with `subject/product/hero` role → subject description
   - Background slot → background description
   - Style reference slot → style matching instructions
   - Text slots → overlay instructions with font/color/position
3. Position is described in natural language: "placed in the top-left area, large and prominent"
4. The skeleton is filled, prefix/suffix/quality boost appended

## Editor Canvas Generation

When generating from the editor canvas:
1. Konva canvas is exported as a PNG screenshot (base64)
2. Canvas elements are described in natural language via `canvas-description.ts`
3. The screenshot becomes the first image input (role: "prototype")
4. AI is instructed to "produce a polished, high-quality final design" matching the layout

## Brand Kit Injection

`src/lib/brand-kit-injector.ts` appends brand constraints to any prompt:

```
--- BRAND GUIDELINES ---
BRAND COLORS: Use these colors as the primary palette: #FF6B35, #004E89, #1A936F
BRAND FONTS: Use Inter for headings and Merriweather for text elements
BRAND VOICE: The design should convey a professional yet approachable tone
BRAND IDENTITY: Key brand attributes — innovative, trustworthy, modern
BRAND LOGO: Include the brand logo prominently in the design
```

This happens transparently when the user has a default brand kit.

## Models

| Model | Use Case |
|-------|----------|
| `gemini-3-pro-high` | Prompt building (text-only response, higher quality reasoning) |
| `gemini-3-pro-image` | Image generation (default, returns images) |

## Credit Costs

| Action | Credits |
|--------|---------|
| Image generation (per variation) | 1 |
| Smart resize (per format) | 1 |
| Background edit | 1 |
| Batch item | 1 |
