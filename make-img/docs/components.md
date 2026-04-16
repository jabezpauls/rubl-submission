# Components

## Layout Components

### AppSidebar (`src/components/layout/app-sidebar.tsx`)
Collapsible navigation sidebar. Contains nav links to all pages and UsageBadge in footer.

**Nav items**: Dashboard, Create, Templates, Projects, History, Brand Kit, Campaigns, Batch, Template Builder, Marketplace, Teams

### AppHeader (`src/components/layout/app-header.tsx`)
Top header bar with page title and ThemeToggle.

### UsageBadge (`src/components/layout/usage-badge.tsx`)
Credit usage indicator in sidebar footer. Shows plan name, remaining/total credits, and a progress bar. Turns red when credits <= 5. Fetches from `GET /api/usage`.

## Create Wizard Components

### FormatPicker (`src/components/create/format-picker.tsx`)
Grid of format preset cards grouped by category (Social, Marketing, Print). Each card shows name, dimensions, and aspect ratio icon.

### ReferenceUpload (`src/components/create/reference-upload.tsx`)
Image upload area with drag-and-drop. Each uploaded image gets a **purpose tag** selector:
- Product photo
- Style reference
- Brand asset
- Background
- Other

### StylePicker (`src/components/create/style-picker.tsx`)
Visual grid of 15 style presets grouped by category. Each card shows emoji thumbnail, name, and description. Selected style adds a `promptModifier` to the generation prompt.

### PromptPreview (`src/components/create/prompt-preview.tsx`)
Displays the AI-crafted prompt with editable textarea. Shows color palette swatches, composition notes, and suggested text area positions.

### GenerationProgress (`src/components/create/generation-progress.tsx`)
Live status tracker during generation. Polls the generation endpoint and shows progress. Redirects to editor on completion.

## Editor Components

### KonvaCanvas (`src/components/editor/konva-canvas.tsx`)
Main interactive 2D canvas built with Konva.js and react-konva. Renders:
- Template background image
- Slot overlay regions (draggable/resizable)
- Freestyle overlays (text, rectangles, circles, images)
- Selection handles and transform controls

Supports zoom via `canvasScale` in editor store.

### CanvasWrapper (`src/components/editor/canvas-wrapper.tsx`)
Container for the Konva canvas with responsive sizing.

### FreestylePanel (`src/components/editor/freestyle-panel.tsx`)
Left panel for freestyle templates. Contains:
- "Add Text" / "Add Shape" / "Add Image" buttons
- Layer list with reorder, duplicate, delete
- Property editor for selected overlay (font, color, size, position)

### SlotPanel (`src/components/editor/slot-panel.tsx`)
Left panel for slot-based templates. Shows each template slot with:
- Image upload dropzone (for image slots)
- Text input with font/color pickers (for text slots)
- Region drawing tool for focus areas

### GenerationPanel (`src/components/editor/generation-panel.tsx`)
Right panel with:
- Prompt editor textarea
- Style preset dropdown
- Variation count selector (1-4)
- "Generate" button
- Generation progress indicator

### OutputsPanel (`src/components/editor/outputs-panel.tsx`)
Gallery of generated image variations. Each image has:
- "Set as Background" button
- "Add as Layer" button
- Download button
- Favorite (star) toggle
- "Edit" button (opens edit chat)

### CopyPanel (`src/components/editor/copy-panel.tsx`)
AI copywriting tab. Input description and tone, get back:
- Headlines (copy to clipboard / add to canvas)
- Caption text
- Hashtag suggestions
- CTA suggestions

### ResizePanel (`src/components/editor/resize-panel.tsx`)
Multi-format resize interface. Shows:
- Source image preview
- Checkbox list of target formats
- "Resize All" button
- Progress grid with status per format

### EditChat (`src/components/editor/edit-chat.tsx`)
Conversational image editing panel:
- Current image displayed at top
- Message history with image versions inline
- Text input for editing instructions
- Each response shows the new image version

### ImageTools (`src/components/editor/image-tools.tsx`)
Background manipulation toolbar:
- Remove background
- Replace background (with text prompt)
- Blur background

### VersionTimeline (`src/components/editor/version-timeline.tsx`)
Visual timeline of project versions:
- Version number and label
- Timestamp
- Thumbnail preview
- "Restore" button to revert

### PublishPanel (`src/components/editor/publish-panel.tsx`)
Social media publishing interface:
- List of connected accounts
- Platform selection
- Caption and hashtag input
- Publish button

## Page Structure

### Dashboard (`/dashboard`)
```
Page
├── Favorites section (starred images grid)
├── Recent Creations section (latest generations)
├── Quick Start section (template cards)
└── "Start Creating" CTA button
```

### Create (`/create`)
```
Page
├── Step indicator (0-3)
└── Current step component:
    ├── FormatPicker (step 0)
    ├── ReferenceUpload + StylePicker (step 1)
    ├── PromptPreview (step 2)
    └── GenerationProgress (step 3)
```

### Editor (`/editor/[projectId]`)
```
Page
├── Left Panel
│   └── FreestylePanel or SlotPanel
├── Center (tabbed)
│   ├── Canvas tab → CanvasWrapper → KonvaCanvas
│   ├── Outputs tab → OutputsPanel
│   ├── AI Copy tab → CopyPanel
│   ├── Resize tab → ResizePanel
│   └── Versions tab → VersionTimeline
└── Right Panel
    └── GenerationPanel
```

### Templates (`/templates`)
Grid of template cards with thumbnail, name, category, and "Use Template" button.

### Projects (`/projects`)
List of user's projects with name, template, last modified date, and "Open" link.

### Brand Kit (`/brand-kit`)
Form-based editor with:
- Logo upload
- 3 color pickers (primary, secondary, accent) + additional palette
- Font selectors (primary, secondary)
- Voice/tone textarea
- Brand keywords input
- "Set as Default" toggle

### Campaigns (`/campaigns`)
- Campaign list with status badges
- Create campaign modal
- Campaign detail page with project grid and platform coverage checker

### Batch (`/batch`)
- Job name input
- Base prompt textarea
- Headlines list (add/remove)
- Color schemes list
- Format checkboxes
- Variation counter (shows cartesian product)
- "Start Batch" button

### Marketplace (`/marketplace`)
- Search bar
- Category filter buttons
- Sort dropdown (popular, newest, name)
- Template card grid

### Teams (`/teams`)
- Team list with member counts
- Create team form (name, slug)
- Team detail with member management

## UI Primitives

shadcn/ui components in `src/components/ui/`:
- Button, Card, Input, Textarea, Select
- Dialog, Sheet, Popover, Tooltip
- Tabs, Separator, Badge
- Toaster (via sonner)
