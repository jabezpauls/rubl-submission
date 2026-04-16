# Features

## Phase 1: Core Experience

### Download & Export
Download generated images directly or export the composed canvas.
- Download button on each generated image in the outputs panel
- Canvas export via Konva `stage.toBlob()`
- Files: `outputs-panel.tsx`, `canvas-export.ts`, `konva-canvas.tsx`

### Format Presets
11 presets across 3 categories for all major platforms.

**Social Media:**
| Preset | Dimensions | Aspect |
|--------|-----------|--------|
| Instagram Post | 1080x1080 | 1:1 |
| Instagram Story | 1080x1920 | 9:16 |
| Facebook Post | 1200x630 | 1.91:1 |
| X/Twitter Post | 1200x675 | 16:9 |
| LinkedIn Post | 1200x1200 | 1:1 |
| LinkedIn Banner | 1584x396 | 4:1 |
| Pinterest Pin | 1000x1500 | 2:3 |
| YouTube Thumbnail | 1280x720 | 16:9 |

**Marketing:**
| Preset | Dimensions | Aspect |
|--------|-----------|--------|
| Marketing Poster | 1200x1600 | 3:4 |
| Email Header | 600x200 | 3:1 |

**Print:**
| Preset | Dimensions | Aspect |
|--------|-----------|--------|
| A4 Print | 1240x1754 | 1:1.41 |

Files: `format-presets.ts`, `format-picker.tsx`

### Generation History
Dashboard shows recent creations with favorites section. History page provides full browsing with filtering.
- Files: `dashboard/page.tsx`, `history/page.tsx`, `use-generation-history.ts`

### Image as Canvas Layer
Generated images can be set as canvas background or added as a draggable overlay layer.
- "Set as Background" replaces canvas background
- "Add as Layer" creates a movable overlay
- Files: `outputs-panel.tsx`, `editor-store.ts`

### AI Copy Generator
Generate marketing text from a description. Returns headlines, captions, hashtags, and CTAs.
- Tone picker (professional, casual, exciting, luxury, etc.)
- Platform-aware generation
- "Copy to clipboard" and "Add to Canvas" for each result
- Files: `api/ai-copy/route.ts`, `editor/copy-panel.tsx`

### Favorite Generations
Star/unstar generated images for quick access. Favorites appear in a dedicated dashboard section.
- Files: `api/generations/images/[imageId]/favorite/route.ts`, `outputs-panel.tsx`

---

## Phase 2: Differentiators

### One-Click Multi-Platform Resize
Generate adapted versions of a design for different platforms. Uses AI to recompose layouts (not just crop/stretch).
- Select target formats from checkboxes
- Progress grid shows each resize
- Files: `api/resize/route.ts`, `editor/resize-panel.tsx`, `resize-store.ts`

### Brand Kit
Store brand identity and auto-inject into every generation.
- Logo upload
- 3 primary colors + additional palette
- Primary and secondary fonts
- Voice/tone description
- Brand keywords
- Default brand kit auto-applies to all generations
- Files: `brand-kit/page.tsx`, `api/brand-kit/route.ts`, `brand-kit-injector.ts`

### Conversational Image Editing
Multi-turn chat to iteratively edit generated images.
- Chat interface with image versions inline
- Instructions like "remove the person", "change sky to sunset"
- Files: `editor/edit-chat.tsx`, `edit-store.ts`, `api/freestyle/refine/route.ts`

### Background Removal / Replacement
One-click background operations for product photos.
- Actions: remove, replace (with scene prompt), blur
- Files: `api/edit/background/route.ts`, `editor/image-tools.tsx`

### Visual Style Library
15 browsable style presets with prompt modifiers.

**Categories:**
| Category | Styles |
|----------|--------|
| Clean & Modern | Minimalist, Corporate Clean, Flat Design |
| Bold & Expressive | Bold Typography, Neon Glow, Pop Art, Grunge |
| Artistic | Watercolor, Isometric 3D, Editorial, Pastel |
| Retro & Vintage | Retro 80s, Vintage |
| Photographic | Photorealistic, Cinematic |

Each style adds a `promptModifier` to the generation prompt.
Files: `style-library.ts`, `create/style-picker.tsx`, `freestyle-store.ts`

---

## Phase 3: Professional Features

### Campaign Workspaces
Group projects into marketing campaigns. Platform coverage checker suggests which formats are missing.
- Campaign detail page shows all projects with format grid
- Green checks for completed formats, gray for missing
- "Create missing" pre-fills the creation flow
- Files: `campaigns/page.tsx`, `api/campaigns/route.ts`

### Version History
Every generation auto-creates a project version snapshot. Users can browse and restore.
- Visual timeline with thumbnails
- Restore to any previous version
- Files: `editor/version-timeline.tsx`, `api/projects/[id]/versions/route.ts`

### Batch Generation
Parametric matrix: headlines x color schemes x formats = N variations.
- Input variables as comma-separated lists
- Real-time variation count display
- Progress tracking per variation
- Files: `batch/page.tsx`, `api/batch/route.ts`, `batch-store.ts`

### Template Builder
Create custom templates with slot layouts and prompt rules.
- Konva-based visual slot editor
- Image and text slot types
- Prompt rule configuration
- Published to personal templates (or marketplace)
- Files: `template-builder/page.tsx`, `api/templates/create/route.ts`

---

## Phase 4: Growth & Monetization

### Usage Tracking & Credits
Credit-based system with subscription tiers.

| Plan | Monthly Credits |
|------|----------------|
| Free | 20 |
| Pro | 500 |
| Enterprise | 5,000 |

- 1 credit = 1 image variation
- Auto-resets every 30 days
- 402 error when credits exhausted
- Usage badge in sidebar shows remaining credits
- Files: `usage.ts`, `usage-badge.tsx`, `api/usage/route.ts`

### Template Marketplace
Browse and use community-published templates.
- Search by keyword
- Filter by category
- Sort by popularity, newest, or name
- Files: `marketplace/page.tsx`, `api/marketplace/route.ts`

### Social Media Publishing
Publish designs directly to connected social accounts.
- Connect Meta, LinkedIn, X accounts via OAuth
- Publish with captions and hashtags
- Files: `editor/publish-panel.tsx`, `api/social/`

### Team Workspaces
Shared workspaces with role-based access.
- Roles: owner, admin, member
- Shared brand kits
- Team creation with URL slug
- Files: `teams/page.tsx`, `api/teams/route.ts`
