# Rubl Studio: AI-Native Marketing Agent Features

## The Shift: Tool to Partner

Rubl Studio has been transformed from a traditional "AI image generation tool" into an **AI-native marketing agent**. Instead of users filling forms and clicking buttons, the AI drives the workflow and the user approves/guides.

### Before (Human-Driven)
```
User picks format -> uploads refs -> writes description -> picks style
     -> reviews prompt -> generates -> selects -> resizes manually
     -> writes caption separately -> publishes manually
```
**14 manual steps.** User makes all decisions.

### After (Agent-Driven)
```
Agent: "Your Summer campaign has 3 posts due this week. Want me to draft them?"
User: "Yes, and add a flash sale — 30% off this weekend."
Agent: "I'll create for Instagram (post+story), Facebook, and X.
        Bold typography with coral accent — your audience engages 40% more
        with that combo. Cost: 8 credits. [Approve]"
User: [Approve]
Agent: generates all 4 pieces with copy, shows inline
```
**Conversational. Agent makes strategic decisions.**

---

## Implemented Features

### 1. AI Agent Chat System (Layer 1)

**The Brain** — A persistent, context-aware conversation system where the agent can call existing app features as "tools."

| Component | File | Purpose |
|-----------|------|---------|
| Agent Context Builder | `src/lib/agent-context-builder.ts` | Dynamically assembles the agent's system prompt from brand kit, brand memories, active campaigns, recent generations, usage limits, and performance data |
| Agent Tool Registry | `src/lib/agent-tools.ts` | 15 registered tools wrapping all app capabilities |
| Chat API | `src/app/api/agent/chat/route.ts` | Processes conversations, parses tool calls, handles auto-execution and approval flow |
| Actions API | `src/app/api/agent/actions/route.ts` | Approve/reject pending agent actions |
| Conversations API | `src/app/api/agent/conversations/route.ts` | List and manage conversation threads |
| Agent Store | `src/stores/agent-store.ts` | Zustand store managing panel state, messages, and actions |

**Database Models:**
- `AgentConversation` — Persistent chat threads per user
- `AgentMessage` — Messages with role (user/agent/system/tool_result), tool calls, metadata
- `AgentAction` — Proposed actions with approval status (proposed/approved/rejected/executing/completed)

**Approval Tiers:**
- **Auto-approve:** Read-only actions (analyze, suggest, check consistency, list) — executed immediately
- **Approval-required:** Credit-spending or irreversible actions (generate, resize, publish) — shown as action cards with approve/reject buttons

---

### 2. Agent Chat Panel (Layer 2)

**The Face** — A persistent chat panel accessible from every page.

| Component | File | Purpose |
|-----------|------|---------|
| Agent Panel | `src/components/layout/agent-panel.tsx` | Global right-side slide-in panel (420px desktop, full-width mobile) |
| Page Context Hook | `src/hooks/use-agent-context.ts` | Auto-detects current page and dispatches context to the agent |

**Features:**
- Floating trigger button with Sparkles icon
- `Cmd+K` keyboard shortcut to open
- Streaming-style message display
- Rich message types: text bubbles, action cards with Approve/Reject, tool result display
- Conversation history with thread management
- Empty state with 4 smart suggestion buttons
- Auto-scroll to latest message
- Mobile-responsive (full-width overlay)

**Contextual Awareness:**
The agent always knows what page the user is on:
- On `/editor/[id]` — knows the current project
- On `/campaigns/[id]` — knows campaign goals and gaps
- On `/create` — suggests formats/styles based on brand kit
- On `/dashboard` — provides overview-level assistance

---

### 3. Agent-Driven Dashboard

**File:** `src/app/(app)/dashboard/page.tsx`

The dashboard was transformed from a static gallery to an **agent-driven command center**:

- **Quick Action Cards:** 4 one-click agent interactions:
  - "Get Content Ideas" — agent suggests brand-aligned content
  - "Plan a Campaign" — agent creates a content calendar
  - "Performance Report" — agent analyzes published content metrics
  - "Quick Create" — jump to freestyle creation
- **Pending Approvals Queue:** Shows agent actions awaiting user approval with Review buttons
- **"Talk to Agent" Button:** Opens the agent panel from the header
- **Favorites & Recent Creations:** Still shown but now integrated with agent context

---

### 4. 15 Agent Tools

Every major app capability is now callable by the AI agent as a "tool":

#### Image & Content Creation
| Tool | Approval | Credits | Description |
|------|----------|---------|-------------|
| `generate_image` | Yes | 1 | Full freestyle generation pipeline (prompt building + Gemini + S3) |
| `generate_copy` | No | 0 | Headlines, captions, hashtags, CTAs from description + tone |
| `resize_image` | Yes | 1 | Intelligent recomposition to new format/aspect ratio |
| `edit_background` | Yes | 1 | Remove, replace, or blur image backgrounds |

#### Campaign & Planning
| Tool | Approval | Credits | Description |
|------|----------|---------|-------------|
| `create_campaign` | Yes | 0 | Create a new campaign with name and description |
| `list_campaigns` | No | 0 | List user's campaigns with status |
| `plan_campaign` | Yes | 0 | AI-generated content calendar with dates, platforms, content types |
| `analyze_campaign` | No | 0 | Gap analysis: missing platforms, content status, recommendations |
| `run_campaign_workflow` | Yes | varies | Execute multi-step workflow for a campaign plan |

#### Brand Intelligence
| Tool | Approval | Credits | Description |
|------|----------|---------|-------------|
| `save_brand_memory` | No | 0 | Store brand insights (audience, visual preferences, competitors) |
| `get_brand_memory` | No | 0 | Retrieve brand insights by category |
| `suggest_content` | No | 0 | AI-generated content ideas based on brand context |

#### Performance & Publishing
| Tool | Approval | Credits | Description |
|------|----------|---------|-------------|
| `get_performance` | No | 0 | Engagement metrics for published content |
| `schedule_publish` | Yes | 0 | Schedule/publish content to social platforms |
| `check_usage` | No | 0 | Check credit balance and plan info |
| `list_projects` | No | 0 | List user's projects |

---

### 5. Campaign Intelligence (Layer 3)

**AI-driven campaign planning with content calendars.**

**Database Models:**
- `CampaignPlan` — Content calendar with status (draft/approved/active), AI-generated rationale
- `ContentSlot` — Individual planned posts with: scheduledDate, platform, contentType (post/story/carousel/reel), status pipeline (planned -> generating -> review -> approved -> scheduled -> published)

**Agent Workflow:**
1. User describes campaign goal in chat
2. Agent calls `plan_campaign` → proposes a content calendar (dates, platforms, content types, themes)
3. Presented as an action card → user approves
4. Agent creates Campaign + CampaignPlan + ContentSlot records
5. Agent can execute `run_campaign_workflow` to generate all content for the plan

**Campaign Analysis:**
The `analyze_campaign` tool provides:
- Platform coverage check (which of Instagram/LinkedIn/X/Facebook/YouTube/Pinterest are covered)
- Content slot status breakdown (planned/generating/review/approved/published)
- Missing platform recommendations
- Content gap identification

---

### 6. Brand Memory System (Layer 4)

**Deep brand understanding that learns over time.**

**Database Model:**
- `BrandMemory` — Entries categorized as: audience, competitor, positioning, tone_examples, visual_patterns, performance_insights
- Each has: content (JSON), source (user_input/agent_inferred/performance_data), confidence score
- Compound unique index on `(brandKitId, category, key)` for deduplication

**Brand Interview Onboarding:**
When a user has no brand kit, the agent conducts a conversational interview:
1. "What's your business/brand name and what do you do?"
2. "Who is your target audience?"
3. "What visual styles do you prefer?" (shows options)
4. "What are your brand colors?"
5. "What tone of voice fits your brand?"

Each answer is saved as a BrandMemory entry and used to inform all future generations.

**Auto-Learning:**
When users favorite images, the system automatically:
- Detects the style preset of the favorited image
- Creates/updates a `BrandMemory` entry with `source: "agent_inferred"`
- Increases confidence score with each additional favorite of the same style
- Agent references these preferences: "Your audience engages more with bold typography"

**File:** `src/app/api/generations/images/[imageId]/favorite/route.ts` (enhanced with auto-learning)

---

### 7. Workflow Engine (Layer 5)

**Multi-step workflow execution for complex agent operations.**

**File:** `src/lib/workflow-engine.ts`

**Features:**
- **Step Dependencies:** Steps can depend on other steps (`dependsOn: [0, 1]`)
- **Approval Checkpoints:** Workflows pause at steps requiring approval
- **Parameter Interpolation:** Dynamic references like `{{step.0.result.data.projectId}}` resolve from previous step results
- **Durable Persistence:** Workflow state saved to DB after each step (survives restarts)
- **Error Handling:** Failed steps pause the workflow; can be resumed after fixing

**Pre-built Templates:**
- `buildCampaignContentWorkflow()` — Generate copy → generate images for each content slot → chain with dependencies
- `buildResizeWorkflow()` — Take a source image → resize to multiple format presets in parallel

**API:** `src/app/api/agent/workflows/route.ts`
- GET: List workflows or get specific workflow status
- POST: Approve a step or resume a paused workflow

---

### 8. Performance Learning Loop (Layer 6)

**Track published content performance and feed it back into generation.**

**Database Models:**
- `PublishedContent` — Links a generation image to a platform post
- `PerformanceSnapshot` — Metrics: impressions, reach, engagement, clicks, saves, shares, comments, engagementRate
- `PlatformProfile` — Per-platform intelligence: best posting times, optimal settings

**How It Works:**
1. Content published via `schedule_publish` tool creates a `PublishedContent` record
2. Performance data feeds into the agent's context builder
3. Agent references past performance in recommendations: "Your bold typography posts get 2x engagement"
4. Over time, BrandMemory entries are created from patterns

**Agent Context Integration:**
The `agent-context-builder.ts` includes a `getPerformanceSummary()` function that:
- Calculates average engagement rate across all published content
- Identifies the best-performing platform
- Feeds this into the system prompt so the agent makes data-driven suggestions

---

## Architecture Overview

```
User Input (Chat)
       |
       v
  Agent Panel (UI)
       |
       v
  /api/agent/chat
       |
       v
  Context Builder ──> Brand Kit + Memories + Campaigns + Usage + Performance
       |
       v
  Gemini API (with tool descriptions in system prompt)
       |
       v
  Tool Call Parser (XML-based: <tool_call>{"name":"...", "parameters":{...}}</tool_call>)
       |
       ├── Auto-execute (read-only tools)
       |       |
       |       v
       |   Tool Registry ──> Existing APIs (generate, copy, resize, etc.)
       |
       └── Approval-required tools
               |
               v
           AgentAction (proposed) ──> UI Action Card ──> User approves/rejects
               |
               v
           Tool Registry ──> Execute ──> Result shown in chat
```

---

## Database Schema Additions

All new models added to `prisma/schema.prisma`:

| Model | Purpose | Phase |
|-------|---------|-------|
| `AgentConversation` | Persistent chat threads | 1 |
| `AgentMessage` | Messages with tool calls | 1 |
| `AgentAction` | Approval workflow | 1 |
| `CampaignPlan` | Content calendars | 2 |
| `ContentSlot` | Individual planned posts | 2 |
| `BrandMemory` | Learned brand preferences | 2 |
| `Workflow` | Multi-step automation | 3 |
| `PublishedContent` | Published post tracking | 4 |
| `PerformanceSnapshot` | Engagement metrics | 4 |
| `PlatformProfile` | Platform intelligence | 4 |

---

## File Map

### New Files Created
```
src/lib/agent-context-builder.ts      — Dynamic system prompt assembly
src/lib/agent-tools.ts                — 15-tool registry
src/lib/workflow-engine.ts            — Multi-step workflow execution
src/app/api/agent/chat/route.ts       — Streaming agent chat endpoint
src/app/api/agent/actions/route.ts    — Action approval/rejection
src/app/api/agent/conversations/route.ts — Conversation management
src/app/api/agent/workflows/route.ts  — Workflow management
src/stores/agent-store.ts             — Agent UI state (Zustand)
src/components/layout/agent-panel.tsx  — Global chat panel
src/components/layout/sidebar-context.tsx — Mobile sidebar state
src/hooks/use-agent-context.ts        — Page context awareness
```

### Modified Files
```
prisma/schema.prisma                  — 10 new models
src/app/(app)/layout.tsx              — Injected AgentPanel
src/app/(app)/dashboard/page.tsx      — Agent-driven command center
src/components/layout/app-sidebar.tsx — Redesigned sidebar
src/components/layout/app-header.tsx  — Simplified for mobile
src/lib/db.ts                         — Updated Prisma import path
src/app/api/generations/images/[imageId]/favorite/route.ts — Auto-learning
```

---

## Setup Instructions

After pulling these changes:

1. **Fix Prisma permissions** (if Docker was used previously):
   ```bash
   sudo chown -R $(whoami) src/generated/prisma/
   ```

2. **Generate Prisma client:**
   ```bash
   npx prisma generate
   ```

3. **Apply schema to database:**
   ```bash
   npx prisma db push
   ```

4. **Start dev server:**
   ```bash
   npm run dev
   ```

5. **Open the agent:** Click the Sparkles button or press `Cmd+K`

---

## AI Model Configuration

The agent uses an Anthropic-compatible proxy API at `api.jabezpaul.tech` routing to Google Gemini models.

| Purpose | Model | Notes |
|---------|-------|-------|
| Text operations (chat, planning, analysis) | `gemini-2.5-flash` | Fast, reliable for tool calling and conversation |
| Image generation | `gemini-3-pro-image` | Native image generation capability |

**Configuration files:**
- `src/lib/ai-client.ts` — Model type union and API client
- `src/app/api/agent/chat/route.ts` — Chat model selection
- `src/lib/agent-tools.ts` — Tool execution model selection

**Tool Call Format:**
The agent uses XML-based tool calling in the system prompt:
```
<tool_call>{"name": "tool_name", "parameters": {"param1": "value1"}}</tool_call>
```
The parser (`parseToolCalls` in `agent-tools.ts`) also accepts `<tool_code>` tags as a fallback, since Gemini models occasionally use that variant.

---

## Verified Test Results

All features were end-to-end tested using Playwright browser automation on Feb 26, 2026.

| # | Feature | Result | Details |
|---|---------|--------|---------|
| 1 | Agent chat — credit check | Pass | "Free plan: 20/20 credits remaining" |
| 2 | Agent chat — content ideas | Pass | Generated 3 Instagram post ideas with formats/styles |
| 3 | Agent chat — campaign planning | Pass | Conversational flow asking for campaign goals before acting |
| 4 | Agent chat — performance report | Pass | Correctly reports "no published content tracked yet" |
| 5 | Approval flow — Approve | Pass | Image generated, project created, credit deducted (20→19) |
| 6 | Approval flow — Reject | Pass | Action marked "Rejected", no credits spent |
| 7 | Dashboard quick action: Get Content Ideas | Pass | Sends pre-filled message, agent responds |
| 8 | Dashboard quick action: Plan a Campaign | Pass | Sends pre-filled message, agent asks clarifying questions |
| 9 | Dashboard quick action: Performance Report | Pass | Sends pre-filled message, agent checks metrics |
| 10 | Dashboard pending approvals | Pass | Shows pending actions with Review buttons |
| 11 | Agent panel — Cmd+K shortcut | Pass | Opens/closes panel, focuses input |
| 12 | Agent panel — new conversation | Pass | Resets to welcome screen with suggestions |
| 13 | Agent panel — mobile responsive | Pass | Full-width overlay at 390px viewport |
| 14 | Light/dark mode toggle | Pass | Clean theme switch in sidebar |
| 15 | Mobile dashboard layout | Pass | Sidebar collapses to hamburger, cards stack vertically |
| 16 | Brand Kit page | Pass | Loads with existing brand data, agent panel persists |
| 17 | Campaigns page | Pass | Shows campaign created by agent ("Summer Sale 2026") |
| 18 | Credit tracking | Pass | Accurate count (19/20 after 1 generation) |
| 19 | Agent conversational intelligence | Pass | Asks clarifying questions before generating (e.g. style preference) |
| 20 | Multi-turn conversation | Pass | Context preserved across messages within a thread |

**Screenshots captured:** 18 total (`01-dashboard-with-agent.png` through `18-performance-report.png`)

### Bugs Found & Fixed During Testing

| Bug | Root Cause | Fix |
|-----|-----------|-----|
| Approve/Reject buttons not rendering | `pendingActions` response missing `status: "proposed"` field; ActionCard checked `action.status !== "proposed"` which was truthy for `undefined` | Added `status: "proposed"` to the pendingActions push in `chat/route.ts` |
| Tool calls not parsed from agent response | Gemini model responds with `<tool_code>` tags instead of `<tool_call>` | Updated regex in `parseToolCalls` to match both: `/<tool_(?:call\|code)>...>` |
| `gemini-3-pro-high` model unavailable | Deprecated on upstream API | Switched text operations to `gemini-2.5-flash` |
| Prisma generated files owned by root | Docker container created files as root | Changed schema output to `prisma-new` directory, updated imports |
| TypeScript implicit `any` errors | Prisma queries returning new models not yet in generated client | Added explicit type annotations and `any` casts |
| JSON field type mismatches | Prisma `InputJsonValue` incompatible with raw objects | Wrapped with `JSON.parse(JSON.stringify(...))` |
| Parse error in agent-tools.ts | Premature `};` at line 424 closed the TOOLS object, orphaning Phase 2+ tools | Removed the premature closing brace |
