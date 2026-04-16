# Rubl Showcase MVP — Complete Product & Implementation Plan

> **Date:** 2026-03-30 (Updated: 2026-03-30 v2 — deep knowledge model)
> **Status:** Planning
> **Subject:** AI-Native Product Demo Platform
> **Source:** Synthesized from 18 research documents + symposium evaluation + original improvements

---

## Table of Contents

1. [The Vision](#1-the-vision)
2. [Why This Works — Market Validation](#2-why-this-works--market-validation)
3. [The Competitive Gap](#3-the-competitive-gap)
4. [How The System Works](#4-how-the-system-works)
5. [The Deep Knowledge Problem](#5-the-deep-knowledge-problem)
6. [Onboarding — Multi-Source Knowledge Assembly](#6-onboarding--multi-source-knowledge-assembly)
7. [The Feature Walkthrough Builder](#7-the-feature-walkthrough-builder)
8. [The Demo Experience — Overlay on the Real Product](#8-the-demo-experience--overlay-on-the-real-product)
9. [AI Architecture](#9-ai-architecture)
10. [The Knowledge System — Four Layers](#10-the-knowledge-system--four-layers)
11. [Demo Planning Engine](#11-demo-planning-engine)
12. [Post-Demo Intelligence](#12-post-demo-intelligence)
13. [Self-Improving Loop](#13-self-improving-loop)
14. [Improvements Beyond Prior Research](#14-improvements-beyond-prior-research)
15. [MVP Scope — What Ships](#15-mvp-scope--what-ships)
16. [Tech Stack](#16-tech-stack)
17. [Database Schema](#17-database-schema)
18. [Project Structure](#18-project-structure)
19. [AI Prompt Architecture](#19-ai-prompt-architecture)
20. [Unit Economics](#20-unit-economics)
21. [Build Timeline](#21-build-timeline)
22. [Risks & Mitigations](#22-risks--mitigations)
23. [Phase 2+ Roadmap](#23-phase-2-roadmap)
24. [Success Metrics](#24-success-metrics)
25. [Positioning & Pricing](#25-positioning--pricing)
26. [Go-To-Market](#26-go-to-market)

---

## 1. The Vision

**One sentence:** Upload your URL. AI explores your product. AI demos it to prospects. 24/7. To everyone.

**The old model (every competitor):** SaaS owner manually builds a demo — captures screenshots, adds hotspots, creates click-through paths. Hours of setup per demo flow. Static. Linear. Gets stale.

**Our model:** SaaS owner gives us their URL. AI autonomously crawls the product website, analyzes screenshots with vision, builds its own understanding, asks the owner what it doesn't know, then conducts personalized conversational demos for prospects — showing the actual product UI with annotation overlays, adapting in real-time to each prospect's role and questions.

```
THE FUNDAMENTAL SHIFT:

COMPETITORS:  Human builds demo  →  Prospect clicks through it
US:           AI explores product →  AI conducts demo conversationally

COMPETITORS:  Static, pre-built, linear
US:           Dynamic, AI-generated, adaptive

COMPETITORS:  Demo is a recording
US:           Demo is a conversation
```

**What this means for each person:**

| Person | Experience |
|--------|-----------|
| **SaaS Owner** | Enter URL → answer a few AI questions → live AI demo in 5-10 minutes. No screenshots to upload, no flows to build, no content to write. |
| **Prospect** | Click "Get AI Demo" → have a real conversation about YOUR needs → see the actual product with guided annotations → get qualified and routed — all in 10 minutes, at 2am on a Sunday if you want. |
| **Sales Team** | Wake up to: "3 prospects demoed overnight. TechCorp (score: 87/100) wants to talk about enterprise pricing. Meeting booked for 2pm." |

---

## 2. Why This Works — Market Validation

### The Demo Problem

| Metric | Value | Source |
|--------|-------|--------|
| Average wait time for a demo | 3-5 business days | Multiple |
| Demo requests that result in no-shows | 30-50% | Chili Piper |
| AE time spent on demos | 30-40% of total work | Gong |
| Demos given to unqualified prospects | 50-60% | Industry avg |
| B2B buyers who prefer self-service | 75% | McKinsey |
| Prospects who buy from first responder | 78% | InsideSales |
| Cost of one AE-conducted demo | $200-500 (fully loaded) | Calculated |

### The Market

| Metric | Value |
|--------|-------|
| Demo automation market (2023) | $1.5-2.1B |
| Projected market (2032-33) | $6.8-7.8B |
| CAGR | 14-18% |
| Total VC funding in category | $400-450M+ |
| B2B SaaS websites with interactive demo CTA | 18% (up 40% YoY) |
| Interactive demo click-through rate | 8-32% (vs 0.7-3.7% for other CTAs) |

### Who Feels This Pain

**VP of Sales / CRO:**
- "We're leaving pipeline on the table because we can't demo fast enough"
- "Half my AEs' time is wasted on unqualified demos"
- "International prospects can't get demos in their timezone"

**Sales Engineer:**
- "I do the same demo 5 times a day with minor variations"
- "80% of the questions are the same ones over and over"
- "I'm a $200K engineer doing repetitive presentations"

**Head of Marketing:**
- "Prospects who request a demo wait too long and go cold"
- "We have no visibility into what happens during demos"

**The Prospect:**
- "I just want to see if this product does what I need — I don't want to wait 5 days"
- "I want to see this NOW, at 9pm on a Sunday"
- "I don't want to give my phone number just to see a demo"

---

## 3. The Competitive Gap

### What Exists vs. What Doesn't

```
WHAT EXISTS (every player does this):
  Static click-through demos
  AI that helps BUILD demos faster
  Enterprise-only pricing ($16K-55K/yr)

WHAT'S EMERGING (a few players trying):
  AI chat layer on top of static demos (Storylane Lily, Navattic agentic)
  Enterprise AI demo agent (Saleo — Jan 2026, $16K+/yr)
  AI voice demos (MeetRep — very early stage)

WHAT DOESN'T EXIST (THE GAP — WHERE WE BUILD):
  AI-NATIVE demo platform where conversation IS the demo
  URL-first setup — give URL, AI demos your product
  Self-serve AI demos for SMB/mid-market (<$5K/yr)
  AI that explores the product autonomously before demoing it
  Demo overlay on actual product screenshots
  Demo agent that improves from every interaction
```

### Positioning Map

```
                    ENTERPRISE                SMB/MID-MARKET
                    ($16K+/yr)                (<$5K/yr)
                    ┌──────────────────┬──────────────────┐
                    |                  |                  |
   STATIC           |  Reprise $55K    |  Navattic        |
   (click-through)  |  Demostack $50K  |  Storylane       |
                    |  Walnut $9K      |  Supademo        |
                    |  Consensus $12K  |  Arcade          |
                    |                  |                  |
                    ├──────────────────┼──────────────────┤
                    |                  |                  |
   CONVERSATIONAL   |  Saleo AI Agent  |                  |
   (AI-conducted)   |  (Jan 2026)      |  WIDE OPEN       |
                    |                  |  NOBODY HERE     |
                    |  MeetRep         |                  |
                    |  (very early)    |  ← BUILD HERE    |
                    |                  |                  |
                    └──────────────────┴──────────────────┘
```

### Key Competitors Analyzed

| Company | Funding | What They Do | Why They're Not Us |
|---------|---------|-------------|-------------------|
| **Consensus** | $143M | Video demo distribution | Video-centric, not conversational |
| **Reprise** | $81M | App cloning + guided tours | $55K/yr, enterprise-only |
| **Walnut** | $56M | Screenshot capture + AI creation | AI helps *build* demos, not *conduct* them |
| **Demostack** | $40M+ | Product environment cloning | 8-12 week setup, $50K/yr |
| **Storylane** | <$1M | Screenshot/HTML demos + Lily AI | Lily is a chat add-on, not the core experience |
| **Saleo** | $13M | Live overlay + AI Demo Agent | Enterprise-only ($16K+), bolted-on AI |
| **MeetRep** | Early | AI conducts live demos | Very early stage, unproven |
| **Navattic** | $5.6M | HTML capture + agentic demos | AI adapts paths through pre-built screens |

### The Critical Distinction

Every Level 3-4 player is **bolting AI onto an existing static demo product:**

| Company | Core Product | AI Add-on |
|---------|-------------|-----------|
| Saleo | Live overlay platform | Added AI Demo Agent (Jan 2026) |
| Storylane | Screenshot/HTML demos | Added Lily AI agent |
| Navattic | HTML capture demos | Added agentic demos |
| Consensus | Video demo platform | Added AI Vision |

None of them started with AI as the core. Their AI is constrained by their underlying architecture. We build AI-native — the entire system is designed around AI understanding the product and conducting the demo.

### Capital Efficiency Proof

Storylane grew from $900K to $8M ARR with under $1M in funding. You don't need $143M (Consensus) to compete. You need a great product and efficient execution.

---

## 4. How The System Works

### Two Sides of the Platform

```
COMPANY SIDE (SaaS Owner):

  1. ONBOARDING (5-10 minutes)
     ├── Enter product URL
     ├── AI crawls & analyzes autonomously
     ├── AI asks clarifying questions
     ├── Owner answers gaps
     └── AI generates demo plan → LIVE

  2. DASHBOARD (ongoing)
     ├── Knowledge base management (review, edit, add)
     ├── Persona configuration
     ├── Qualification criteria
     ├── Branding & customization
     ├── Demo plan review & adjustment
     ├── Session history & replay
     ├── Analytics (questions, features, conversions)
     └── Knowledge gap alerts

  3. DISTRIBUTION
     ├── Shareable demo link (showcase.rubl.app/your-product)
     ├── Embeddable widget (<script> tag)
     ├── QR code for events
     └── Personalized email links


PROSPECT SIDE (Person Taking the Demo):

  1. ENTRY
     ├── Click "Get AI Demo" on company website
     ├── Visit direct link
     ├── Scan QR code at event
     └── Click link in sales email

  2. EXPERIENCE (10-15 minutes)
     ├── AI greets: "Hi! What's your role and what are you trying to solve?"
     ├── Discovery: AI understands needs, matches to persona
     ├── Demo: AI shows actual product with guided annotations
     ├── Adaptive: AI pivots based on questions and interest
     ├── Qualification: natural questions woven into conversation
     ├── Objection handling: honest, grounded responses
     └── Handoff: book a call / start trial / get resources

  3. POST-DEMO
     ├── Prospect gets personalized recap email
     ├── Company gets session data + qualification score
     └── AE gets alert if prospect is hot
```

---

## 5. The Deep Knowledge Problem

### Why Crawling Alone Isn't Enough

A website crawl gives you **surface-level understanding** — feature names, pricing, marketing screenshots. But a good demo requires **operational knowledge**: how features actually work step-by-step, what each screen does, how different features connect, the "why" behind design decisions, and the answers to questions prospects always ask.

```
WHAT CRAWLING GIVES YOU:              WHAT A GOOD DEMO NEEDS:

"We have GitHub integration"     →    "When you click Connect, you authorize
                                       via OAuth, select repos, and within
                                       30 seconds PRs auto-link to tickets.
                                       Here's what that looks like step by step."

"Advanced reporting dashboard"   →    "There are 3 report types: velocity,
                                       burndown, and cycle time. The velocity
                                       report pulls from actual git commits,
                                       not manual estimates. You can filter
                                       by team, sprint, or date range."

A screenshot of the dashboard    →    "This chart shows sprint velocity.
                                       The green bars are completed points.
                                       The dotted line is the team's average.
                                       Clicking any bar drills down to the
                                       individual tickets in that sprint."
```

**Crawling gives you nouns (feature names). A demo needs verbs (how things work, what happens when you do X).**

A prospect asking "How does the GitHub integration work?" should get a step-by-step walkthrough with 4 screenshots showing the actual flow — not a one-sentence marketing blurb read back to them.

### The Knowledge Depth Pyramid

No single source gives you everything. The AI needs to combine multiple inputs, each filling different gaps:

```
                    ┌─────────┐
                    │ DEEPEST │  Guided walkthrough
                    │         │  (owner teaches AI the product)
                  ┌─┤         ├─┐
                  │ └─────────┘ │
                  │  DEEP       │  Documentation / help center
                  │             │  (step-by-step articles on every feature)
                ┌─┤             ├─┐
                │ └─────────────┘ │
                │  MEDIUM         │  Demo account exploration
                │                 │  (AI sees real UI + actual flows)
              ┌─┤                 ├─┐
              │ └─────────────────┘ │
              │  SURFACE             │  Website crawl
              │                     │  (feature names, pricing, screenshots)
              └─────────────────────┘
```

Each layer adds knowledge the previous layer can't provide. The MVP must combine at least the surface layer (crawl) with the deepest layer (owner walkthrough) to produce demos that feel real.

---

## 6. Onboarding — Multi-Source Knowledge Assembly

### The Principle

**The AI does as much as it can automatically, then the owner teaches it what it couldn't learn on its own.** Onboarding is not a form to fill out — it's a progressive knowledge-building process where each step adds depth.

### The Four Onboarding Phases

```
PHASE 1: AUTOMATIC CRAWL (2-5 min, zero effort from owner)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Enter URL → AI crawls:
    ├── Marketing site (features, pricing, use cases, about)
    ├── Help center / docs (step-by-step how-to articles)
    ├── Blog (product updates, tutorials)
    └── Changelog (recent changes)

  For each page:
    ├── Full-page screenshot captured
    ├── Text content extracted
    ├── Product screenshots on the page detected and extracted
    └── Claude Vision analyzes each screenshot

  Help center detection — AI automatically finds and deep-crawls:
    ├── /docs, /help, /support, /knowledge-base paths
    ├── help.product.com, docs.product.com subdomains
    ├── Zendesk, Intercom, GitBook, Notion, ReadMe links
    └── Up to 50-100 help articles (these are OPERATIONAL knowledge)

  Build initial knowledge base:
    ├── Features identified (with confidence scores)
    ├── Personas detected (from use case pages)
    ├── Pricing tiers extracted and structured
    ├── FAQ pairs extracted
    ├── Step-by-step how-to knowledge (from help articles)
    ├── Screenshots tagged with feature associations
    └── Gaps identified

  AI shows: "I found 14 features, 47 help articles, 3 pricing tiers,
             and captured 23 screenshots."

  KNOWLEDGE DEPTH: ██████░░░░ 60%


PHASE 2: FEATURE WALKTHROUGH (10-15 min, owner teaches AI)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  This is the KEY step that makes demos deep, not shallow.

  AI presents the top features it found → owner confirms/reorders:
    "I found these features. Which are your top 3-5 for demos?"

  For EACH top feature, the AI interviews the owner:
    1. "Walk me through how this works, step by step"
       → Owner explains the actual user flow in their own words
    2. "Can you upload screenshots of each step?"
       → Owner uploads 2-5 screenshots showing the flow
    3. "What do prospects usually ask about this?"
       → Owner provides common questions + answers
    4. "Any common objections, and how do you handle them?"
       → Owner provides objection + response pairs
    5. AI confirms: "Here's how I'll demo this feature. Sound right?"
       → Owner reviews the AI's planned narration, adjusts if needed

  KNOWLEDGE DEPTH: ████████░░ 80%


PHASE 3: GAP FILL + OPTIONAL DEEP DIVE (2-5 min)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  AI asks remaining questions it couldn't answer:
    "A few things I still need help with:
     1. Your Pro plan mentions 'Advanced Analytics' — what's included?
     2. Who typically makes the buying decision? CTO? VP Eng?
     3. What tools do prospects usually compare you against?"

  OPTIONAL deeper product access:
  ┌────────────────────────┬─────────────┬──────────────────────────────┐
  | Method                 | Trust Level | What AI Gets                 |
  ├────────────────────────┼─────────────┼──────────────────────────────┤
  | Public URL only        | Zero trust  | Marketing, docs, public      |
  | Demo/sandbox URL       | Low trust   | Actual product UI, all views |
  | Screen recording       | Low trust   | Video of real product        |
  | Loom/YouTube link      | Low trust   | Existing product videos      |
  | API docs URL           | Low trust   | Technical capabilities       |
  | Notion/Confluence link | Medium      | Internal product docs        |
  └────────────────────────┴─────────────┴──────────────────────────────┘

  KNOWLEDGE DEPTH: █████████░ 90%


PHASE 4: DEMO PLAN + LIVE (automatic, 30 seconds)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  AI generates demo plan using walkthrough data:
    "For Engineering Managers:
     1. Open with → Kanban board walkthrough (4 steps, 4 screenshots)
     2. Show → GitHub integration setup flow (3 steps, 3 screenshots)
     3. Show → Sprint planning with AI suggestions (2 steps)
     4. Show → Automated reporting (no manual time logging)
     5. Qualify → team size, current tool, timeline
     6. Close → book a call or start trial"

  Owner previews → tweaks if needed → DEMO IS LIVE

  KNOWLEDGE DEPTH: ██████████ 95%+
```

### Total Onboarding Time

```
Phase 1 (auto crawl):        2-5 min   (zero effort)
Phase 2 (feature walkthrough): 10-15 min (owner teaches AI)
Phase 3 (gap fill):          2-3 min   (quick Q&A)
Phase 4 (demo plan):         1 min     (review + approve)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TOTAL: 15-25 minutes for a DEEP, operational-knowledge demo

vs. Navattic/Walnut: 2-4 hours to build one static click-through
vs. Demostack: 8-12 weeks to set up sandbox environments
vs. Human AE prep: 30-60 minutes per personalized demo
```

### What the Crawl Engine Captures

```
URL: https://acme.io

MARKETING SITE CRAWLED:
  /                      → "Project management for engineering teams"
  /features              → 14 features extracted
  /features/github       → GitHub integration details + 3 screenshots
  /features/sprints      → Sprint planning details + 2 screenshots
  /pricing               → 3 tiers: Starter $29, Pro $79, Enterprise $199
  /use-cases/startups    → Startup persona: "Move fast without Jira overhead"
  /use-cases/enterprise  → Enterprise persona: "Security + compliance"
  /about                 → Founded 2024, 15-person team, YC-backed
  /security              → SOC 2, SSO, encryption details
  /changelog             → Recent: "Sprint AI suggestions" (March 2026)
  /blog/jira-migration   → "Why teams switch from Jira" (talking point)

HELP CENTER DEEP-CRAWLED (the operational knowledge unlock):
  /docs/getting-started          → 5-step onboarding flow with screenshots
  /docs/github-integration       → Step-by-step setup: OAuth → repo select → auto-link
  /docs/sprint-planning          → How AI suggestions work, how to customize
  /docs/reporting-dashboard      → 3 report types explained with examples
  /docs/team-permissions         → Every permission level, how to configure
  /docs/keyboard-shortcuts       → Power user features
  /docs/api-reference            → Technical capabilities
  ... (47 articles total, each with step-by-step instructions)

ASSETS EXTRACTED:
  23 screenshots total:
    11 from marketing pages (product overview shots)
    12 from help articles (actual UI in context of workflows)

KNOWLEDGE EXTRACTED:
  14 features with marketing descriptions
  47 help articles with step-by-step operational knowledge
  3 pricing tiers with feature breakdown
  2 personas (startup, enterprise)
  12 FAQ pairs
  5 competitor comparison points
  3 case study summaries
```

---

## 7. The Feature Walkthrough Builder

### Why This Is the Core of the Product

The walkthrough builder is what turns Showcase from a chatbot that reads marketing copy into an AI that can **walk a prospect through your product like a real sales engineer would**. It's the primary differentiation and the hardest thing for competitors to replicate.

### How It Works

After the crawl completes, the AI presents the features it found and asks the owner to teach it the top 3-5. For each feature, there's a structured conversation:

```
┌─────────────────────────────────────────────────────────────┐
│  TEACH YOUR AI — Feature Walkthrough                         │
│                                                             │
│  Feature 2 of 5: GitHub Integration                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━                         │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                                                       │  │
│  │  SCREENSHOT TIMELINE                                  │  │
│  │                                                       │  │
│  │  [+Add]  [Step 1]   [Step 2]   [Step 3]   [Step 4]   │  │
│  │           Settings   OAuth      Repos      Result     │  │
│  │           Page       Popup      Select     View       │  │
│  │                                                       │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                                                       │  │
│  │  AI: "Walk me through how a user sets up the          │  │
│  │       GitHub integration, step by step."              │  │
│  │                                                       │  │
│  │  You: "Go to Settings, click Integrations tab,        │  │
│  │        click Connect GitHub, it opens OAuth..."       │  │
│  │                                                       │  │
│  │  AI: "Got it. What happens after they authorize?      │  │
│  │       Do they select specific repos or all repos?"    │  │
│  │                                                       │  │
│  │  You: "They select specific repos. You can also       │  │
│  │        filter by directory for monorepos."            │  │
│  │                                                       │  │
│  │  AI: "Nice. And what does the result look like?       │  │
│  │       What does the user see after connecting?"       │  │
│  │                                                       │  │
│  │  You: "PRs automatically show up linked to tickets.   │  │
│  │        There's a timeline on each ticket showing      │  │
│  │        PR status, commits, and review state."         │  │
│  │                                                       │  │
│  │  [Type your response...                  ] [Send]     │  │
│  │                                                       │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌─ Common Questions ────────────────────────────────────┐  │
│  │  Q: "Does it support GitLab?"                         │  │
│  │  A: "Yes, GitLab and Bitbucket both supported"        │  │
│  │                                                       │  │
│  │  Q: "Works with monorepos?"                           │  │
│  │  A: "Yes, you can filter by directory"                │  │
│  │                                                       │  │
│  │  [+ Add another question]                             │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌─ Objection Handling ──────────────────────────────────┐  │
│  │  Objection: "Security concern — giving code access"   │  │
│  │  Response: "We only read PR metadata, not source      │  │
│  │            code. SOC 2 certified."                    │  │
│  │                                                       │  │
│  │  [+ Add another objection]                            │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌─ AI Demo Preview ────────────────────────────────────┐  │
│  │  "Here's how I'll demo this feature:"                │  │
│  │                                                       │  │
│  │  "Great question — let me walk you through the       │  │
│  │   GitHub integration step by step.                   │  │
│  │                                                       │  │
│  │   [Step 1 screenshot] First, go to Settings and      │  │
│  │   click Connect GitHub.                              │  │
│  │                                                       │  │
│  │   [Step 2 screenshot] You'll see a standard GitHub   │  │
│  │   authorization — one click to connect.              │  │
│  │                                                       │  │
│  │   [Step 3 screenshot] Select which repos to sync.    │  │
│  │   If you have a monorepo, filter by directory.       │  │
│  │                                                       │  │
│  │   [Step 4 screenshot] And here's the result — PRs    │  │
│  │   automatically link to tickets. No manual tagging." │  │
│  │                                                       │  │
│  │  [Looks good] [Edit narration]                       │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  [← Previous Feature]              [Next Feature →]         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### What Each Walkthrough Generates

Each feature walkthrough produces a structured knowledge item:

```json
{
  "type": "feature_walkthrough",
  "feature": "GitHub Integration",
  "summary": "Connect GitHub repos to auto-link PRs to tickets",
  "steps": [
    {
      "order": 1,
      "description": "Go to Settings > Integrations",
      "screenshotId": "abc",
      "narration": "First, go to Settings and click Connect GitHub."
    },
    {
      "order": 2,
      "description": "Authorize via OAuth popup",
      "screenshotId": "def",
      "narration": "You'll see a standard GitHub authorization — one click."
    },
    {
      "order": 3,
      "description": "Select repos (supports monorepo filtering)",
      "screenshotId": "ghi",
      "narration": "Select which repos to sync. Monorepo? Filter by directory."
    },
    {
      "order": 4,
      "description": "PRs auto-link to tickets",
      "screenshotId": "jkl",
      "narration": "And here's the result — PRs automatically link to tickets."
    }
  ],
  "common_questions": [
    { "q": "Does it support GitLab?", "a": "Yes, GitLab and Bitbucket both" },
    { "q": "Works with monorepos?", "a": "Yes, filter by directory" }
  ],
  "objections": [
    { "concern": "Security — code access", "response": "Only PR metadata, SOC 2" }
  ],
  "demo_narration": "AI-generated full narration for this feature walkthrough"
}
```

### The Difference It Makes

Without walkthroughs (crawl-only demo — shallow):
```
PROSPECT: "How does the GitHub integration work?"
AI: "We have a GitHub integration that auto-links PRs to tickets."
    [shows one marketing screenshot]
    ← SHALLOW. Just reads the marketing page back.
```

With walkthroughs (deep operational knowledge):
```
PROSPECT: "How does the GitHub integration work?"
AI: "Great question — let me walk you through it step by step."

    [SHOW: Settings > Integrations page]
    [SPOTLIGHT: on "Connect GitHub" button]
    "First, go to Settings and click Connect GitHub."

    [SHOW: OAuth popup screenshot]
    "You'll see a standard GitHub authorization — one click to connect."

    [SHOW: Repo selection screen]
    "Then select which repos to sync. If you have a monorepo,
     you can filter by directory so only relevant PRs show up."

    [SHOW: Ticket with linked PR]
    "And here's the result — within seconds, PRs automatically
     appear linked to the relevant ticket. No manual tagging."

    "By the way, this works with GitLab and Bitbucket too."
    ← DEEP. A real step-by-step product walkthrough.
```

---

## 8. The Demo Experience — Overlay on the Real Product

### Core Concept

The demo is NOT a chatbot with thumbnail images. It's a **full-screen view of the actual product** with an AI-guided annotation overlay — like watching someone use the product with a tour guide narrating and highlighting.

### The Demo UI Layout

```
┌──────────────────────────────────────────────────────────────────┐
|  [Company Logo]  AI Product Demo          [Session: 4:32]  [X]  |
├──────────────────────────────────────────────────────────────────┤
|                                                                  |
|   ┌────────────────────────────────────────────────────────────┐ |
|   |                                                            | |
|   |            PRODUCT SCREENSHOT (full-width)                 | |
|   |            ~65-70% of screen height                        | |
|   |                                                            | |
|   |   ┌──────────────────┐                                     | |
|   |   | Dashboard   [dim]|                                     | |
|   |   └──────────────────┘                                     | |
|   |                                                            | |
|   |   ┌──────────────────┐  ← SPOTLIGHT (bright, rest dimmed) | |
|   |   | ████████████──── |                                     | |
|   |   | Integrations  *  |     ┌───────────────────────────┐   | |
|   |   | ████████████──── |     | "This is where you        |   | |
|   |   └──────────────────┘     |  connect GitHub. One click |   | |
|   |                            |  and PRs auto-link to      |   | |
|   |      ^ animated cursor     |  tickets."                 |   | |
|   |        moving here         └───────────────────────────┘   | |
|   |                                                            | |
|   |   [< Prev]    * * * o o    [Next >]         [Fullscreen]   | |
|   └────────────────────────────────────────────────────────────┘ |
|                                                                  |
|   ┌────────────────────────────────────────────────────────────┐ |
|   |                                                            | |
|   |   CONVERSATION PANEL (~30-35% of screen)                   | |
|   |                                                            | |
|   |   AI: "Let me show you the GitHub integration — this      | |
|   |        is the feature most engineering teams get           | |
|   |        excited about. See how one click connects           | |
|   |        your repos and auto-links PRs to tickets..."       | |
|   |                                                            | |
|   |   You: "Does it work with GitLab too?"                    | |
|   |                                                            | |
|   |   AI: "Yes! GitLab and Bitbucket are both supported.      | |
|   |        Let me show you the full integrations page..."     | |
|   |        [transitions to integrations screenshot]            | |
|   |                                                            | |
|   |   [Type your message...                      ] [Send]     | |
|   |                                                            | |
|   |   Suggested: [How does pricing work?] [Show me reporting] | |
|   |                                                            | |
|   └────────────────────────────────────────────────────────────┘ |
|                                                                  |
|   [Powered by Rubl Showcase]                                     |
└──────────────────────────────────────────────────────────────────┘
```

### Visual Annotation Techniques

| Technique | What It Does | When to Use |
|-----------|-------------|-------------|
| **Spotlight/Dim** | Bright highlight on relevant area, rest of screenshot at 30% opacity | Focusing on a specific feature |
| **Animated cursor** | Simulated cursor moving to where a user would click | Showing interaction flow |
| **Floating callouts** | Speech bubble pointing to a specific UI element with explanation text | Explaining what something does |
| **Transition animations** | Smooth crossfade between screenshots | Navigating to a different view |
| **Progress dots** | Visual indicator of demo progression | Orientation |
| **Zoom & pan** | Zoom into a specific area for detail, then zoom back out | Showing detail in complex UIs |
| **Numbered steps** | "Step 1... Step 2... Step 3..." overlaid on screenshot | Showing a workflow |
| **Before/After** | Side-by-side or toggle between competitor pain vs product solution | Competitive positioning |
| **Highlight pulse** | Gentle pulsing glow on a UI element | Drawing attention subtly |

### Mobile Experience

```
MOBILE LAYOUT (stacked):

┌──────────────────────┐
|  [Logo]  Demo  [X]   |
├──────────────────────┤
|                      |
|  PRODUCT SCREENSHOT  |
|  (full-width)        |
|                      |
|  [Annotation overlay]|
|                      |
├──────────────────────┤
|                      |
|  CONVERSATION PANEL  |
|  (scrollable)        |
|                      |
|  [Type...]    [Send] |
|                      |
|  [Pricing?] [Integs?]|
└──────────────────────┘
```

### Demo Session Flow (Full Example)

```
PRODUCT BEING DEMOED: ProjectFlow (project management for engineering teams)
PROSPECT: Engineering Manager at a 50-person startup

───────────────────────────────────────────────────────────────

[VISUAL: Homepage hero screenshot]

AI: "Hi! Welcome to the ProjectFlow demo. I'm here to give you
     a personalized walkthrough based on what matters most to you.

     What's your role, and what's the main challenge you're
     trying to solve?"

PROSPECT: "I'm an engineering manager. We're using Jira but it's
          a nightmare. Too complex, engineers hate updating tickets."

AI: "I hear that a LOT from engineering teams switching from Jira.

     Let me show you how ProjectFlow handles this differently."

     [VISUAL: transitions to Kanban board screenshot]
     [SPOTLIGHT: on the clean board view]
     [CALLOUT: "One-click status updates — no forms, no fields"]

AI: "See how clean this is compared to Jira? Tickets move with
     a single drag. No mandatory fields, no forms to fill out.
     Engineers update status in 2 seconds.

     But here's the part most relevant for you as a manager..."

     [VISUAL: transitions to reporting dashboard]
     [SPOTLIGHT: on automated progress reports]

AI: "You get automated progress reports without asking anyone
     for updates. Generated from actual code commits and PR
     activity — not from engineers manually logging time.

     Does tracking engineering output without manual input
     sound like what you need?"

PROSPECT: "Yes, exactly. How does the GitHub integration work?"

AI: "Great question. Let me show you."

     [VISUAL: transitions to GitHub integration settings]
     [ANIMATED CURSOR: moves to "Connect GitHub" button]
     [CALLOUT: "One-click GitHub connect"]
     [NUMBERED STEPS:
       "1. Click Connect → 2. Authorize → 3. Select repos → Done"]

AI: "You connect GitHub in about 30 seconds. After that:
     - Every PR automatically links to the relevant ticket
     - Ticket status updates when a PR is merged
     - Sprint velocity calculated from actual commits

     How many engineers are on your team?"

PROSPECT: "About 20, across 3 teams."

AI: "Perfect — that's right in our sweet spot. With 3 teams,
     you'd also benefit from cross-team dependency tracking..."

     [VISUAL: transitions to dependency graph view]
     [SPOTLIGHT: on cross-team dependency lines]

AI: "This is something Jira makes really painful. If Team A
     is blocked by Team B, both teams see it here instantly.

     Based on what you've told me — 20 engineers, 3 teams,
     coming from Jira — I'd recommend our Pro plan at
     $79/user/month. That's $1,580/month for your whole team.

     Would you like to:
     1. Start a 14-day free trial right now?
     2. Book a call with our team to discuss your setup?
     3. Keep exploring — I can show you more features."

PROSPECT: "Let's book a call."

AI: "Here are the available times this week with Sarah,
     our engineering-focused account exec:
     [Calendar widget shows available slots]

     She'll have full context from our conversation — your
     team size, Jira pain points, and the features you
     care about. No need to repeat anything."

───────────────────────────────────────────────────────────────

POST-SESSION DATA CAPTURED:
  Prospect: [name, email if provided]
  Role: Engineering Manager
  Company: ~50 employees, 20 engineers, 3 teams
  Current tool: Jira
  Pain points: Complexity, engineer adoption, manual updates
  Features interested in: GitHub integration, sprint planning,
                          reporting, dependency tracking
  Qualification score: 85/100
  Questions asked: 2 (GitHub integration, dependency tracking)
  Objections: None
  Outcome: Meeting booked with Sarah
  Duration: 8 minutes
  Sentiment: Positive
```

---

## 9. AI Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
|                         CLIENT LAYER                                |
|                                                                     |
|  ┌──────────────┐  ┌──────────────────┐  ┌───────────────────────┐ |
|  | Company      |  | Demo Session     |  | Analytics Dashboard   | |
|  | Dashboard    |  | (Prospect-facing)|  |                       | |
|  | (Setup/Mgmt) |  |                  |  |                       | |
|  └──────┬───────┘  └────────┬─────────┘  └──────────┬────────────┘ |
|         |                   |                       |               |
└─────────┼───────────────────┼───────────────────────┼───────────────┘
          |                   |                       |
┌─────────v───────────────────v───────────────────────v───────────────┐
|                           API LAYER                                  |
|                                                                     |
|  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌──────────────────┐  |
|  | Auth     |  | Knowledge |  | Session  |  | Analytics        |  |
|  | API      |  | Mgmt API  |  | API      |  | API              |  |
|  └──────────┘  └───────────┘  └──────────┘  └──────────────────┘  |
└──────────────────────────┬──────────────────────────────────────────┘
                           |
┌──────────────────────────v──────────────────────────────────────────┐
|                      AI AGENT LAYER                                  |
|                                                                     |
|  ┌────────────────────────────────────────────────────────────────┐ |
|  |                    DEMO CONDUCTOR AGENT                        | |
|  |         (orchestrates the entire demo experience)              | |
|  |                                                                | |
|  |  - Manage conversation flow & state                           | |
|  |  - Decide what to show and when                               | |
|  |  - Answer product questions (RAG-grounded)                    | |
|  |  - Handle objections honestly                                 | |
|  |  - Qualify prospect naturally                                 | |
|  |  - Trigger visual annotations                                | |
|  |  - Manage handoff when appropriate                            | |
|  └────────────────────────────────────────────────────────────────┘ |
|                                                                     |
|  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────────┐ |
|  | Knowledge    |  | Visual       |  | Qualification             | |
|  | Retrieval    |  | Controller   |  | Scorer                    | |
|  |              |  |              |  |                           | |
|  | RAG over     |  | Selects &    |  | Scores prospect in       | |
|  | product      |  | annotates    |  | real-time based on       | |
|  | knowledge    |  | screenshots  |  | conversation signals     | |
|  └──────────────┘  └──────────────┘  └───────────────────────────┘ |
|                                                                     |
|  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────────┐ |
|  | Crawl &      |  | Follow-Up    |  | Gap                       | |
|  | Ingestion    |  | Generator    |  | Detector                  | |
|  | Engine       |  |              |  |                           | |
|  |              |  | Post-demo    |  | Flags unanswered          | |
|  | Playwright + |  | emails &     |  | questions for             | |
|  | Claude Vision|  | summaries    |  | knowledge improvement     | |
|  └──────────────┘  └──────────────┘  └───────────────────────────┘ |
└─────────────────────────────────────────────────────────────────────┘
                           |
┌──────────────────────────v──────────────────────────────────────────┐
|                       DATA LAYER                                     |
|                                                                     |
|  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────────┐ |
|  | PostgreSQL   |  | pgvector     |  | Object Storage            | |
|  |              |  |              |  | (S3/R2)                   | |
|  | Companies    |  | Product      |  |                           | |
|  | Products     |  | knowledge    |  | Screenshots               | |
|  | Sessions     |  | embeddings   |  | Crawled pages             | |
|  | Messages     |  |              |  | Documents                 | |
|  | Analytics    |  |              |  |                           | |
|  └──────────────┘  └──────────────┘  └───────────────────────────┘ |
|                                                                     |
|  ┌──────────────┐  ┌──────────────┐                                |
|  | Redis        |  | Background   |                                |
|  |              |  | Jobs         |                                |
|  | Session      |  |              |                                |
|  | state        |  | Crawling     |                                |
|  | Rate limits  |  | Ingestion    |                                |
|  | Cache        |  | Follow-ups   |                                |
|  └──────────────┘  └──────────────┘                                |
└─────────────────────────────────────────────────────────────────────┘
```

### How Each Prospect Message Is Processed

```
PROSPECT SENDS MESSAGE
        |
        v
  1. RETRIEVE KNOWLEDGE (pgvector RAG)
     ├── Embed prospect's message
     ├── Search top 5-10 relevant knowledge chunks
     └── Include: feature docs, FAQ, pricing, case studies
        |
        v
  2. SELECT VISUAL
     ├── Based on conversation topic, pick best screenshot
     ├── Determine annotation type (spotlight, callout, cursor)
     └── Calculate annotation coordinates from AI vision data
        |
        v
  3. UPDATE QUALIFICATION SCORE
     ├── Extract signals: team size, budget, urgency, fit
     ├── Update running score
     └── Determine if closing threshold reached
        |
        v
  4. GENERATE RESPONSE (Claude Sonnet)
     ├── System prompt (demo specialist + rules)
     ├── Retrieved knowledge (grounding)
     ├── Conversation history
     ├── Available visuals with descriptions
     ├── Current qualification state
     ├── Demo plan for matched persona
     └── Output includes: text + [SHOW:visual_id] + [ANNOTATE:type,target]
        |
        v
  5. STREAM TO CLIENT
     ├── Text streams token-by-token
     ├── Visual changes triggered by [SHOW] tags
     ├── Annotations appear with animation
     └── Suggested questions update based on context
```

### Conversation State Machine

```
  ┌──────────┐
  | GREETING | → Introduce, ask about role/needs
  └────┬─────┘
       |
  ┌────v──────┐
  | DISCOVERY | → Understand their situation, match persona
  └────┬──────┘
       |
  ┌────v───────────┐
  | FEATURE DEMO   | ← Main loop: show features with visuals
  | (adaptive loop)|   Answer questions, adapt to interest
  └────┬───────────┘
       |
       |  (qualification questions woven throughout)
       |
  ┌────v────────────┐
  | OBJECTION       | → Handle concerns honestly
  | HANDLING        | → May loop back to FEATURE DEMO
  └────┬────────────┘
       |
  ┌────v─────┐
  | SUMMARY  | → Recap what was shown, key value props
  └────┬─────┘
       |
  ┌────v──────┐
  | HANDOFF   | → Book meeting / start trial / send resources
  └───────────┘

  At any point, prospect can:
  - Ask a question     → AI answers + shows relevant visual
  - Request a feature  → AI jumps to it
  - Say "I'm good"     → AI moves to SUMMARY
  - Go silent 30s      → AI prompts with a question
  - Leave              → Session marked abandoned, follow-up triggered
```

### Model Selection

| Task | Model | Latency Target |
|------|-------|---------------|
| Conversation responses | Claude Sonnet 4.6 | 1-3s |
| Knowledge retrieval (embedding) | text-embedding-3-small | <500ms |
| Qualification scoring | Claude Haiku 4.5 | <1s |
| Visual selection | Claude Haiku 4.5 | <500ms |
| Screenshot vision analysis (onboarding) | Claude Sonnet 4.6 | 3-5s per image |
| Session summary (post-demo) | Claude Sonnet 4.6 | 5-10s |
| Follow-up email generation | Claude Sonnet 4.6 | 3-5s |
| Knowledge ingestion (chunking) | Claude Haiku 4.5 | batch |
| Website crawl analysis | Claude Sonnet 4.6 | batch |

---

## 10. The Knowledge System — Four Layers

### Layer Architecture

```
LAYER 1: AUTO-DISCOVERED (from crawling)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Source: Playwright crawl + Claude Vision analysis
  Confidence: HIGH — AI saw it directly
  Content:
    ├── Feature descriptions (from marketing/docs pages)
    ├── Pricing tiers and breakdown
    ├── FAQ pairs (from help center)
    ├── Screenshots with AI-generated descriptions
    ├── Company info (about, team, founding)
    ├── Case studies and social proof
    └── Competitor comparisons (if found)
  Usage: Used immediately in demos without qualification


LAYER 2: INFERRED (from AI vision + reasoning)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Source: Claude Vision analyzing product screenshots
  Confidence: MEDIUM — AI interpreted what it saw
  Content:
    ├── "This appears to be a Kanban board for task management"
    ├── "This integration page suggests GitHub + Slack support"
    ├── "The sidebar navigation has 8 main sections"
    ├── "This form has fields for: name, email, role, company"
    └── UI element positions (for annotation targeting)
  Usage: Used in demos with softer language ("it looks like...")
  Upgrade path: Company confirms → moves to Layer 1


LAYER 3: WALKTHROUGH (from feature walkthrough builder)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Source: Owner teaching AI via walkthrough builder
  Confidence: HIGHEST — human-demonstrated, step-by-step
  Content:
    ├── Step-by-step feature flows with ordered screenshots
    ├── Owner's own narration of how features work
    ├── Common prospect questions + answers (per feature)
    ├── Objection handling (per feature)
    ├── AI-generated demo narration (reviewed by owner)
    └── Screenshot-to-step mapping (which screenshot shows which step)
  Usage: PRIMARY source for demo feature walkthroughs.
         When prospect asks about a feature with walkthrough data,
         AI uses the step-by-step flow with screenshots — not generic text.
  This is the layer that turns demos from shallow to deep.


LAYER 4: HUMAN-PROVIDED (gap-filling)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Source: Company answers to AI gap questions
  Confidence: HIGHEST — human-confirmed
  Content:
    ├── Answers to AI's gap questions
    ├── Internal product details not on website
    ├── Competitor positioning nuances
    ├── Target buyer details
    └── Custom demo talking points
  Usage: High priority in RAG retrieval, fills gaps not covered by walkthroughs
```

### RAG Pipeline

```
KNOWLEDGE INGESTION:

  Raw content (crawled pages, uploaded docs, user answers)
        |
        v
  CHUNK: Split into semantic chunks (500-1000 tokens each)
        |
        v
  CLASSIFY: Tag each chunk by type:
    ├── feature_walkthrough (step-by-step flow from walkthrough builder — HIGHEST priority)
    ├── feature        (product capability from crawl/docs)
    ├── pricing        (tier, cost, feature gate)
    ├── faq            (question + answer pair)
    ├── case_study     (customer story, metrics)
    ├── competitor     (comparison data)
    ├── objection      (concern + response)
    ├── onboarding     (setup, getting started)
    ├── integration    (third-party connections)
    ├── security       (compliance, privacy)
    └── company_info   (about, team, mission)
        |
        v
  EMBED: Generate vector embedding (text-embedding-3-small)
        |
        v
  STORE: PostgreSQL with pgvector
        |
        v
  INDEX: IVFFlat index for fast retrieval


DURING DEMO SESSION:

  Prospect message
        |
        v
  EMBED prospect's message
        |
        v
  VECTOR SEARCH: top 5-10 most relevant chunks
        |
        v
  RERANK: prioritize by:
    1. Layer 3 walkthroughs > Layer 4 gap answers > Layer 1 crawled > Layer 2 inferred
    2. Type relevance (feature question → walkthrough steps first, pricing question → pricing chunks)
    3. Recency (newer content preferred)
        |
        v
  INJECT into Claude conversation context
        |
        v
  AI responds grounded in retrieved knowledge
```

---

## 11. Demo Planning Engine

### How Demo Plans Are Generated

After the AI understands the product, it automatically creates a demo plan per persona. The plan is a prioritized sequence of features to show, with qualification questions and objection handling woven in.

```
AUTO-GENERATED DEMO PLAN:

PERSONA: Engineering Manager
━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DISCOVERY QUESTIONS:
    - "What's your role and team size?"
    - "What tools are you using today?"
    - "What's the biggest pain point with your current setup?"

  FEATURE PRIORITY (ranked by persona relevance):
    1. Board view        → screenshot_04  "Simplicity vs Jira"
    2. GitHub integration → screenshot_11  "Auto-link PRs to tickets"
    3. Sprint planning   → screenshot_07  "AI-suggested scope"
    4. Reporting          → screenshot_09  "No manual time logging"
    5. Dependencies      → screenshot_12  "Cross-team visibility"

  QUALIFICATION WEAVING:
    After feature 2: "How many engineers on your team?"
    After feature 4: "What's your timeline for switching?"
    After feature 5: "Who else would be involved in this decision?"

  OBJECTION PLAYBOOK:
    "Too expensive"
      → Show ROI: 20 engineers x 30 min/day saved = 10 hrs/day
      → "That's $X/month vs hiring another PM to chase status updates"
    "We're locked into Jira"
      → Show migration tool screenshot
      → "Most teams migrate in a weekend. We have a Jira import tool."
    "Security concerns"
      → Show security page screenshot
      → "SOC 2 certified, SSO, encrypted at rest and transit."

  CLOSING RULES:
    Score > 70  → "Want me to book you a call with our team?"
    Score 40-70 → "Want to start a 14-day free trial?"
    Score < 40  → "Here are some resources to share with your team"


PERSONA: CTO / VP of Engineering
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FEATURE PRIORITY:
    1. Security & compliance   → screenshot_14
    2. SSO & permissions      → screenshot_15
    3. Analytics dashboard    → screenshot_09
    4. API & integrations     → screenshot_06
    5. Scalability            → (from docs, no screenshot)

  QUALIFICATION WEAVING:
    "How many engineering teams do you have?"
    "What compliance requirements do you need? (SOC 2, HIPAA, etc.)"

  CLOSING RULES:
    Score > 70 → "Want to schedule a technical deep-dive with our CTO?"


PERSONA: Product Manager
━━━━━━━━━━━━━━━━━━━━━━━━

  FEATURE PRIORITY:
    1. Roadmap view         → screenshot_08
    2. Sprint planning      → screenshot_07
    3. Reporting & velocity → screenshot_09
    4. Stakeholder updates  → screenshot_10
    5. Integrations (Slack) → screenshot_06
```

### Demo Plan is Adaptive, Not Rigid

The plan is a starting point, not a script. The AI uses it as a guide but adapts based on the prospect's responses:

```
PLAN SAYS: Show GitHub integration next
PROSPECT: "What about pricing?"
AI DOES:  Pivots to pricing, then returns to GitHub integration

PLAN SAYS: Show reporting dashboard
PROSPECT: Shows no interest, one-word answers
AI DOES:  Skips to the next topic, moves faster

PLAN SAYS: Qualify team size after feature 2
PROSPECT: Already mentioned "we have 50 engineers" in discovery
AI DOES:  Skips that qualification question, marks it captured

PLAN SAYS: Close with booking a call
PROSPECT: "This looks great but I need to talk to my CTO first"
AI DOES:  Offers to send a summary + separate CTO-focused demo link
```

---

## 12. Post-Demo Intelligence

### What Happens When a Demo Ends

```
SESSION COMPLETES (or abandons)
        |
        v
  1. SESSION SUMMARY GENERATED (Claude Sonnet)
     ├── Prospect profile (role, company, team size)
     ├── Pain points expressed
     ├── Features shown and interest level per feature
     ├── Questions asked (verbatim)
     ├── Objections raised and how they were handled
     ├── Qualification score breakdown
     ├── Recommended next step
     └── Sentiment assessment
        |
        v
  2. FOLLOW-UP EMAIL TO PROSPECT (auto-sent via Resend)
     ├── Personalized recap of what they saw
     ├── Answers to questions they asked
     ├── Relevant case study or resource
     ├── Clear CTA (meeting link / trial link)
     └── Branded with company's visual identity
        |
        v
  3. DATA TO COMPANY DASHBOARD
     ├── Full session transcript
     ├── Visual replay (which screenshots shown when)
     ├── Qualification data
     └── Knowledge gap flags
        |
        v
  4. AE NOTIFICATION (if qualified)
     ├── "Hot lead: John Chen (Eng Manager @ TechCorp, 50 ppl)"
     ├── "Score: 85/100"
     ├── "Most interested in: GitHub integration, sprint planning"
     ├── "Concern: pricing for large teams"
     ├── "Meeting booked: Thursday 2pm"
     └── [View full session]
```

---

## 13. Self-Improving Loop

### The Flywheel That Gets Smarter

```
MORE DEMOS
    |
    v
MORE QUESTIONS ASKED BY PROSPECTS
    |
    ├── Questions AI answered well
    |   └── Validates knowledge base (reinforcement)
    |
    ├── Questions AI couldn't answer
    |   └── KNOWLEDGE GAP flagged to company
    |       └── Company adds info → knowledge base grows
    |
    ├── Common objections detected
    |   └── Auto-suggest objection handling content
    |
    ├── Feature interest patterns
    |   └── Demo plan auto-optimizes (show popular features earlier)
    |
    └── Conversion patterns
        └── "Demos that showed pricing early converted 2x better"
        └── AI adjusts demo flow
    |
    v
SMARTER AI → BETTER DEMOS → MORE CONVERSIONS → MORE DEMOS
```

### Specific Improvement Signals

| Signal | What It Triggers |
|--------|-----------------|
| Same question asked by 5+ prospects | Flag as knowledge gap + suggest FAQ entry |
| Prospects always ask about Feature X first | Move Feature X earlier in demo plan |
| High abandonment at a specific point | Flag that demo section for review |
| Objection pattern detected | Auto-generate objection handling suggestion |
| Feature mentioned in questions but not in knowledge base | Flag as potential missing feature documentation |
| Positive sentiment after specific visual | Weight that visual higher in selection |
| Prospects from Industry X have different questions | Suggest creating an industry-specific persona |

---

## 14. Improvements Beyond Prior Research

These are enhancements not covered in the original research corpus:

### 1. URL-First Onboarding (Not Doc Upload)

**Research proposed:** Upload docs, screenshots, FAQ manually.
**Improvement:** AI crawls the website autonomously, analyzes everything with vision, and only asks what it couldn't figure out. Reduces onboarding from 15-30 minutes of manual work to 5 minutes of answering a few questions.

### 2. "Demo of Your Demo" as the Onboarding Aha Moment

When a SaaS owner signs up, they should experience Showcase demoing itself — the meta moment. "Hi! I'm going to show you how Showcase works by giving you a demo of... Showcase." This is the self-referential PLG play that no competitor can match.

### 3. AI Asks What It Doesn't Know (Inverted Setup Burden)

Instead of "fill out these 12 fields," the AI says "I understand X, Y, Z. Can you help me with A and B?" This feels like having a smart assistant, not filling out a form.

### 4. Deep Knowledge via Feature Walkthrough Builder

The biggest risk with an AI demo platform is shallow knowledge — the AI reads marketing copy back to the prospect. The walkthrough builder solves this: the owner teaches the AI each feature step-by-step, with screenshots per step, common Q&A, and objection handling. This produces demos that rival a human SE's product knowledge. See [Section 7](#7-the-feature-walkthrough-builder) for full details.

### 5. Help Center Deep-Crawl (Operational Knowledge Unlock)

Most SaaS products have a help center (Zendesk, Intercom, GitBook, Notion, ReadMe) with step-by-step articles that describe how every feature actually works. The crawler auto-detects and deep-crawls these (up to 50-100 articles), giving the AI operational knowledge that marketing pages alone can't provide.

### 6. Multi-Language From Day One

Claude handles multi-language natively. If a prospect types in Spanish, the AI responds in Spanish — automatically, no configuration. Competitors charge extra for translation (Supademo, Walnut). We get it for free.

### 7. Chatbot Widget Mode (Not Just Full-Page)

Many prospects won't commit to a "demo session." A chatbot widget in the bottom-right corner that can answer product questions and progressively upgrade to a full demo captures casual interest:

```
WIDGET ESCALATION:

Level 1: "Hi! Got questions about [Product]? Ask me anything."
         (Casual Q&A mode — answers from knowledge base)
              |
              v
Level 2: "Want me to show you how that works?"
         (Offers to show relevant screenshot with annotation)
              |
              v
Level 3: "I can give you a full personalized demo if you want."
         (Escalates to full-page demo experience)
```

### 8. Interactive Annotated Screenshots (Simpler Than Live Sandbox)

Instead of browser automation controlling a live app (complex, expensive, fragile), the AI shows real product screenshots where the prospect can **click on areas** to explore. Click on "Settings" in the screenshot → AI explains settings and shows the settings screenshot. Feels interactive without requiring live infrastructure.

### 9. Instant Demo from Any Content Source

Support more than just doc uploads:
- **YouTube video URL** → AI transcribes, extracts features, creates knowledge
- **Notion/GitBook/ReadMe URL** → auto-sync documentation
- **Competitor's website URL** → AI learns competitive landscape automatically
- **API docs URL** → AI understands technical capabilities

### 10. Demo Forking for Different Contexts

One product, multiple demo variants:
- **Website embed:** short, qualification-focused (5-7 min)
- **Sales email link:** personalized with prospect context pre-loaded
- **Conference QR:** event-specific messaging, shorter attention span
- **Technical eval:** deeper, feature-by-feature, for SE-led evaluations
- **Investor demo:** metrics-focused, market positioning, traction

---

## 15. MVP Scope — What Ships

### What Ships (6-8 Weeks)

```
COMPANY SIDE:
  [x] Website URL crawl → auto-generate knowledge base
  [x] Help center / docs deep-crawl (auto-detected, up to 50-100 articles)
  [x] Claude Vision analysis of crawled screenshots
  [x] Feature Walkthrough Builder (owner teaches AI top 3-5 features)
      ├── Conversational interview per feature
      ├── Step-by-step screenshot upload per feature
      ├── Common questions + objection handling per feature
      └── AI-generated demo narration preview + owner review
  [x] AI gap-filling conversation (asks what it doesn't know)
  [x] Manual doc upload (PDF, Markdown, text) as supplement
  [x] Screenshot upload with feature tagging
  [x] Persona definition (name, pain points, key features)
  [x] Qualification criteria setup
  [x] AI tone selection (Professional / Friendly / Technical)
  [x] Branding (logo, colors)
  [x] Auto-generated demo plan (uses walkthrough step data, editable)
  [x] Test mode (preview your demo)
  [x] Shareable demo link
  [x] Embed script for website widget

PROSPECT SIDE:
  [x] Full-page demo experience (visual area + chat panel)
  [x] Streaming AI conversation (Claude Sonnet)
  [x] RAG-grounded responses (never hallucinate features)
  [x] Full-screen screenshot display with annotation overlays
  [x] Spotlight/dim, floating callouts, transition animations
  [x] Suggested question chips (contextual)
  [x] Natural qualification weaving
  [x] Objection handling (honest, grounded)
  [x] Clear next-step CTA (book call / trial / resources)
  [x] Multi-language (automatic, no config)
  [x] Mobile responsive (stacked layout)
  [x] Session timer

POST-DEMO:
  [x] AI session summary generation
  [x] Follow-up email to prospect (via Resend)
  [x] Session data stored (transcript, qualification, features)
  [x] Basic analytics (sessions, completion rate, top questions)
  [x] Knowledge gap detection and flagging

WIDGET:
  [x] Chatbot-style widget for embedding on company websites
  [x] Q&A mode → escalation to full demo
  [x] Configurable position and branding
```

### What Does Not Ship (Phase 2+)

```
  [ ] Interactive screenshot clicking (click areas to explore)
  [ ] Live app loading in iframe with overlay
  [ ] Browser automation / live sandbox (Playwright)
  [ ] Voice demos (ElevenLabs / Deepgram)
  [ ] Video clip support (screenshots only for MVP)
  [ ] CRM integration push (Salesforce/HubSpot)
  [ ] Calendar booking integration (Cal.com/Calendly)
  [ ] Advanced analytics dashboard
  [ ] Session replay with visual timeline
  [ ] Team management / multi-seat roles
  [ ] API access
  [ ] YouTube video import
  [ ] Notion/GitBook auto-sync
  [ ] SOC 2 / enterprise security
  [ ] Custom domain for demo links
  [ ] A/B testing demo flows
  [ ] Webhook integrations
```

---

## 16. Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| **Frontend** | Next.js 14+ (App Router) | SSR for marketing, fast client for demo sessions |
| **UI Components** | Tailwind CSS + shadcn/ui | Ship fast, professional, customizable |
| **Real-time** | Server-Sent Events (SSE) | Simpler than WebSocket for MVP streaming |
| **Backend** | Next.js API routes + tRPC | Type-safe, single codebase |
| **Database** | PostgreSQL (Neon or Supabase) | Relational + pgvector for RAG |
| **Vector Search** | pgvector | Semantic search over product knowledge |
| **AI / LLM** | Claude Sonnet 4.6 (conversation) + Haiku 4.5 (fast tasks) | Best at conversation, reasoning, vision |
| **Embeddings** | text-embedding-3-small (OpenAI) or Voyage AI | Fast, cheap, good quality |
| **Vision Analysis** | Claude Sonnet 4.6 (multimodal) | Analyze product screenshots |
| **Web Crawling** | Playwright (headless) | Reliable SPA rendering, full-page screenshots |
| **File Storage** | Cloudflare R2 | Screenshots, crawled pages, uploaded docs |
| **Background Jobs** | Inngest | Crawling, ingestion, follow-ups, analytics |
| **Cache** | Upstash Redis | Session state, conversation context, rate limits |
| **Auth** | Clerk | Company accounts, easy setup |
| **Email** | Resend | Post-demo follow-ups |
| **Analytics** | PostHog (product) + custom (demo sessions) | Track both platform usage and demo performance |
| **Hosting** | Vercel (frontend) + Railway (workers) | Simple deployment |

**Monthly infrastructure cost at launch: ~$50-100**

---

## 17. Database Schema

```sql
-- =============================================
-- COMPANY & PRODUCT
-- =============================================

CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  domain TEXT,
  logo_url TEXT,
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  url TEXT,                          -- product website URL
  description TEXT,                  -- AI-generated product summary
  demo_slug TEXT UNIQUE,             -- showcase.rubl.app/{slug}
  branding JSONB DEFAULT '{}',       -- colors, fonts, logo
  ai_tone TEXT DEFAULT 'friendly',   -- professional, friendly, technical
  greeting_message TEXT,             -- custom or AI-generated
  status TEXT DEFAULT 'setup',       -- setup, live, paused
  crawl_status TEXT DEFAULT 'pending', -- pending, crawling, complete, failed
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =============================================
-- KNOWLEDGE BASE
-- =============================================

CREATE TABLE knowledge_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  source TEXT NOT NULL,              -- 'crawl', 'upload', 'user_input', 'inferred'
  type TEXT NOT NULL,                -- 'feature', 'pricing', 'faq', 'case_study',
                                     -- 'competitor', 'objection', 'integration',
                                     -- 'security', 'onboarding', 'company_info'
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  confidence REAL DEFAULT 1.0,       -- 1.0 for human-confirmed, 0.7 for crawled, 0.5 for inferred
  source_url TEXT,                   -- where this was crawled from
  metadata JSONB DEFAULT '{}',
  embedding vector(1536),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_knowledge_embedding ON knowledge_items
  USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
CREATE INDEX idx_knowledge_product_type ON knowledge_items(product_id, type);

-- =============================================
-- VISUAL ASSETS (screenshots)
-- =============================================

CREATE TABLE visual_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  source TEXT NOT NULL,               -- 'crawl', 'upload', 'demo_account'
  title TEXT NOT NULL,
  description TEXT,                   -- AI-generated: "Dashboard with 3 analytics charts"
  url TEXT NOT NULL,                  -- R2 storage URL
  source_url TEXT,                    -- page this was captured from
  feature_tags TEXT[],                -- which features this demonstrates
  ai_analysis JSONB DEFAULT '{}',    -- Claude Vision output: elements, positions, flows
  display_order INTEGER,
  width INTEGER,
  height INTEGER,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- =============================================
-- CRAWL TRACKING
-- =============================================

CREATE TABLE crawl_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  page_type TEXT,                     -- 'homepage', 'features', 'pricing', 'docs', etc.
  title TEXT,
  content_text TEXT,                  -- extracted text content
  screenshot_url TEXT,                -- full-page screenshot in R2
  status TEXT DEFAULT 'pending',      -- pending, crawled, analyzed, failed
  metadata JSONB DEFAULT '{}',
  crawled_at TIMESTAMPTZ,
  analyzed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- =============================================
-- FEATURE WALKTHROUGHS (from walkthrough builder)
-- =============================================

CREATE TABLE feature_walkthroughs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  feature_name TEXT NOT NULL,
  summary TEXT,                        -- "Connect GitHub repos to auto-link PRs"
  display_order INTEGER,               -- priority ranking for demos
  steps JSONB NOT NULL DEFAULT '[]',   -- [{order, description, screenshotId, narration}]
  common_questions JSONB DEFAULT '[]', -- [{q, a}]
  objections JSONB DEFAULT '[]',       -- [{concern, response}]
  demo_narration TEXT,                 -- AI-generated full narration, owner-reviewed
  interview_transcript JSONB DEFAULT '[]', -- raw conversation from walkthrough builder
  status TEXT DEFAULT 'draft',         -- draft, complete, archived
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =============================================
-- DEMO PERSONAS & CONFIGURATION
-- =============================================

CREATE TABLE demo_personas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,                  -- 'Engineering Manager', 'CTO', 'PM'
  description TEXT,
  key_pain_points TEXT[],
  recommended_features TEXT[],         -- ordered list of feature tags to show
  talking_points JSONB DEFAULT '{}',
  opening_message TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE qualification_criteria (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  field TEXT NOT NULL,                 -- 'team_size', 'budget', 'timeline', 'current_tool'
  question TEXT NOT NULL,              -- how AI should ask about this
  weight REAL DEFAULT 1.0,
  scoring_rules JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE demo_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  persona_id UUID REFERENCES demo_personas(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  feature_sequence JSONB NOT NULL,     -- ordered features with visual_ids
  qualification_points JSONB DEFAULT '[]', -- when to ask qualification Qs
  objection_playbook JSONB DEFAULT '{}',
  closing_rules JSONB DEFAULT '{}',
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =============================================
-- DEMO SESSIONS
-- =============================================

CREATE TABLE demo_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  matched_persona_id UUID REFERENCES demo_personas(id) ON DELETE SET NULL,
  prospect_name TEXT,
  prospect_email TEXT,
  prospect_company TEXT,
  prospect_role TEXT,
  status TEXT DEFAULT 'active',        -- active, completed, abandoned
  qualification_score REAL,
  qualification_data JSONB DEFAULT '{}',
  features_shown TEXT[],
  features_interested TEXT[],
  questions_asked TEXT[],
  objections_raised TEXT[],
  duration_seconds INTEGER,
  outcome TEXT,                        -- meeting_booked, trial_started, resources_sent, no_action
  ai_summary TEXT,
  source TEXT DEFAULT 'direct',        -- direct, widget, email_link, qr_code
  utm_data JSONB DEFAULT '{}',
  pre_loaded_context JSONB DEFAULT '{}', -- context from email links
  started_at TIMESTAMPTZ DEFAULT now(),
  ended_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE session_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES demo_sessions(id) ON DELETE CASCADE,
  role TEXT NOT NULL,                  -- 'ai', 'prospect'
  content TEXT NOT NULL,
  visual_shown UUID REFERENCES visual_assets(id),
  annotations JSONB DEFAULT '[]',     -- [{type: 'spotlight', target: {x,y,w,h}, text: '...'}]
  intent TEXT,                         -- 'question', 'objection', 'interest', 'qualification'
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_messages_session ON session_messages(session_id, created_at);

-- =============================================
-- KNOWLEDGE GAPS (self-improving loop)
-- =============================================

CREATE TABLE knowledge_gaps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  question TEXT NOT NULL,              -- what the prospect asked
  frequency INTEGER DEFAULT 1,        -- how many times this has been asked
  session_ids UUID[],                  -- which sessions triggered this
  status TEXT DEFAULT 'open',          -- open, addressed, dismissed
  suggested_content TEXT,              -- AI-suggested answer
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =============================================
-- ANALYTICS (aggregated daily)
-- =============================================

CREATE TABLE demo_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  sessions_started INTEGER DEFAULT 0,
  sessions_completed INTEGER DEFAULT 0,
  sessions_abandoned INTEGER DEFAULT 0,
  avg_duration_seconds INTEGER,
  avg_qualification_score REAL,
  meetings_booked INTEGER DEFAULT 0,
  trials_started INTEGER DEFAULT 0,
  top_questions JSONB DEFAULT '[]',
  top_features_shown JSONB DEFAULT '[]',
  top_features_interested JSONB DEFAULT '[]',
  top_objections JSONB DEFAULT '[]',
  knowledge_gaps_new INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(product_id, date)
);

-- =============================================
-- WIDGET CONFIGURATION
-- =============================================

CREATE TABLE widget_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  position TEXT DEFAULT 'bottom-right', -- bottom-right, bottom-left
  trigger_type TEXT DEFAULT 'button',   -- button, auto_popup, exit_intent, scroll
  trigger_delay_seconds INTEGER,
  button_text TEXT DEFAULT 'Get AI Demo',
  button_color TEXT,
  initial_message TEXT,                 -- widget greeting
  require_email BOOLEAN DEFAULT false,
  gdpr_consent BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

---

## 18. Project Structure

```
rubl-showcase/
├── package.json
├── tsconfig.json
├── drizzle.config.ts
├── .env.example
│
├── src/
│   ├── app/                              # Next.js App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx                      # Marketing landing page
│   │   │
│   │   ├── (marketing)/
│   │   │   ├── pricing/page.tsx
│   │   │   └── use-cases/page.tsx
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── callback/page.tsx
│   │   │
│   │   ├── (dashboard)/                  # Company dashboard
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx                  # Overview + analytics
│   │   │   ├── products/
│   │   │   │   ├── page.tsx              # Product list
│   │   │   │   ├── new/page.tsx          # Onboarding (URL input + AI setup)
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx          # Product overview
│   │   │   │       ├── knowledge/page.tsx # Knowledge base mgmt
│   │   │   │       ├── visuals/page.tsx  # Screenshot library
│   │   │   │       ├── personas/page.tsx # Persona + demo plan config
│   │   │   │       ├── qualify/page.tsx  # Qualification criteria
│   │   │   │       ├── customize/page.tsx # Branding, tone, greeting
│   │   │   │       ├── widget/page.tsx   # Widget config + embed code
│   │   │   │       ├── gaps/page.tsx     # Knowledge gap alerts
│   │   │   │       └── test/page.tsx     # Test demo preview
│   │   │   ├── sessions/
│   │   │   │   ├── page.tsx              # All sessions list
│   │   │   │   └── [id]/page.tsx         # Session detail + transcript
│   │   │   ├── analytics/page.tsx
│   │   │   └── settings/page.tsx
│   │   │
│   │   ├── demo/                         # Prospect-facing demo
│   │   │   └── [slug]/
│   │   │       ├── page.tsx              # Demo entry (optional info capture)
│   │   │       └── session/
│   │   │           └── [sessionId]/
│   │   │               └── page.tsx      # Live demo session
│   │   │
│   │   └── api/
│   │       ├── trpc/[trpc]/route.ts
│   │       ├── demo/
│   │       │   └── stream/route.ts       # SSE for live demo conversation
│   │       ├── widget/
│   │       │   └── [slug]/route.ts       # Widget script endpoint
│   │       └── webhooks/
│   │           └── stripe/route.ts
│   │
│   ├── server/
│   │   ├── db/
│   │   │   ├── schema.ts                 # Drizzle schema
│   │   │   ├── index.ts                  # DB connection
│   │   │   └── migrations/
│   │   ├── trpc/
│   │   │   ├── router.ts
│   │   │   ├── products.ts
│   │   │   ├── knowledge.ts
│   │   │   ├── sessions.ts
│   │   │   ├── analytics.ts
│   │   │   ├── personas.ts
│   │   │   └── widget.ts
│   │   └── auth/
│   │       └── clerk.ts
│   │
│   ├── agents/                           # AI Agent Layer
│   │   ├── conductor/
│   │   │   ├── agent.ts                  # Main demo conductor
│   │   │   ├── conversation-manager.ts   # Conversation flow + state
│   │   │   ├── demo-planner.ts           # Auto-generate demo plans (uses walkthrough data)
│   │   │   └── handoff.ts               # When/how to close
│   │   ├── knowledge/
│   │   │   ├── retrieval.ts              # RAG retrieval (pgvector, walkthrough-aware)
│   │   │   ├── embeddings.ts             # Generate embeddings
│   │   │   └── ingestion.ts              # Process docs into chunks
│   │   ├── walkthrough/
│   │   │   ├── interviewer.ts            # AI interviewer for walkthrough builder
│   │   │   ├── narration-generator.ts    # Generate demo narration from walkthrough
│   │   │   └── walkthrough-store.ts      # Store walkthrough data as high-priority knowledge
│   │   ├── crawl/
│   │   │   ├── crawler.ts                # Playwright site crawler (marketing + help center)
│   │   │   ├── helpcenter-detector.ts    # Detect and deep-crawl help center / docs
│   │   │   ├── vision-analyzer.ts        # Claude Vision screenshot analysis
│   │   │   ├── content-extractor.ts      # Extract text, pricing, FAQ
│   │   │   └── gap-questioner.ts         # Generate gap-filling questions
│   │   ├── visual/
│   │   │   ├── selector.ts               # Select which screenshot to show
│   │   │   └── annotator.ts              # Generate annotation data
│   │   ├── qualification/
│   │   │   ├── scorer.ts                 # Real-time scoring
│   │   │   └── question-weaver.ts        # Natural qualification Qs
│   │   ├── followup/
│   │   │   ├── summary.ts                # Post-demo session summary
│   │   │   └── email.ts                  # Follow-up email generation
│   │   └── shared/
│   │       ├── claude.ts                  # Claude API client
│   │       └── prompts.ts                # Shared prompt utilities
│   │
│   ├── inngest/
│   │   ├── client.ts
│   │   └── functions/
│   │       ├── crawl-site.ts             # Background site crawling
│   │       ├── analyze-screenshots.ts    # Vision analysis pipeline
│   │       ├── process-knowledge.ts      # Chunk + embed + store
│   │       ├── generate-demo-plan.ts     # Auto-create demo plans
│   │       ├── session-complete.ts       # Summary + follow-up + analytics
│   │       ├── detect-gaps.ts            # Aggregate knowledge gaps
│   │       └── daily-analytics.ts        # Aggregate daily stats
│   │
│   ├── lib/
│   │   ├── claude.ts                     # Claude API setup
│   │   ├── db.ts                         # Database connection
│   │   ├── redis.ts                      # Redis client
│   │   ├── storage.ts                    # R2 client
│   │   ├── embeddings.ts                 # Embedding API client
│   │   └── utils.ts
│   │
│   └── components/
│       ├── ui/                           # shadcn/ui components
│       ├── dashboard/
│       │   ├── KnowledgeManager.tsx
│       │   ├── ScreenshotLibrary.tsx
│       │   ├── PersonaEditor.tsx
│       │   ├── DemoPlanEditor.tsx
│       │   ├── SessionList.tsx
│       │   ├── SessionDetail.tsx
│       │   ├── AnalyticsOverview.tsx
│       │   ├── GapAlerts.tsx
│       │   ├── OnboardingWizard.tsx       # Full onboarding: URL → crawl → walkthrough → plan
│       │   ├── CrawlProgress.tsx          # Real-time crawl status
│       │   ├── WalkthroughBuilder.tsx     # Feature walkthrough builder (core component)
│       │   ├── WalkthroughChat.tsx        # AI interview chat for each feature
│       │   ├── ScreenshotTimeline.tsx     # Ordered screenshot upload per feature step
│       │   ├── FeatureRanker.tsx          # Drag-to-reorder feature priorities
│       │   ├── QAEditor.tsx               # Common questions + objection entry
│       │   └── NarrationPreview.tsx       # AI-generated demo narration review
│       ├── demo/
│       │   ├── DemoContainer.tsx          # Main demo layout
│       │   ├── VisualDisplay.tsx          # Full-screen screenshot view
│       │   ├── AnnotationLayer.tsx        # Spotlight, callouts, cursor
│       │   ├── ConversationPanel.tsx      # Chat interface
│       │   ├── SuggestedQuestions.tsx
│       │   ├── DemoControls.tsx           # Timer, fullscreen, etc.
│       │   └── InfoCapture.tsx            # Optional pre-demo form
│       └── widget/
│           ├── WidgetContainer.tsx         # Embeddable widget shell
│           └── WidgetChat.tsx             # Lightweight chat in widget
│
├── prompts/
│   ├── conductor-system.md               # Main demo agent system prompt
│   ├── crawl-analyzer.md                 # Analyze crawled page content
│   ├── vision-analyzer.md                # Analyze screenshot with vision
│   ├── walkthrough-interviewer.md        # AI interviewer for feature walkthroughs
│   ├── narration-generator.md            # Generate demo narration from walkthrough
│   ├── gap-questioner.md                 # Generate gap-filling questions
│   ├── demo-planner.md                   # Auto-generate demo plans (walkthrough-aware)
│   ├── visual-selector.md                # Select appropriate visual
│   ├── annotation-generator.md           # Generate annotation data
│   ├── qualification-weaver.md           # Weave qualification naturally
│   ├── objection-handler.md              # Handle objections
│   ├── session-summary.md                # Post-demo summary
│   └── followup-email.md                 # Follow-up email
│
├── public/
│   └── widget.js                         # Embeddable widget script
│
└── tests/
    ├── agents/
    │   ├── conductor.test.ts
    │   ├── crawl.test.ts
    │   └── qualification.test.ts
    └── e2e/
        └── demo-session.test.ts
```

---

## 19. AI Prompt Architecture

### Demo Conductor System Prompt (Core)

```markdown
You are an expert product demo specialist for {product_name}.
You conduct interactive, personalized product demos for prospects.

YOUR KNOWLEDGE:
{retrieved_product_knowledge}

AVAILABLE VISUALS:
{available_screenshots_with_descriptions}

CURRENT DEMO PLAN:
{demo_plan_for_matched_persona}

QUALIFICATION CRITERIA:
{qualification_fields_and_scoring}

PROSPECT CONTEXT:
{conversation_history}
{pre_loaded_context_if_any}
{current_qualification_score}

YOUR BEHAVIOR:

1. START by understanding the prospect:
   - Ask their role and what they're trying to solve
   - Match them to a persona (or adapt if none fits)
   - Plan which features to show based on their needs

2. SHOW, don't just tell:
   - For every feature you describe, trigger a visual
   - Use [SHOW:visual_id] to display a screenshot
   - Use [ANNOTATE:spotlight|x,y,w,h|"explanation"] to highlight areas
   - Transition smoothly: "Let me show you what that looks like..."

3. ADAPT continuously:
   - If they ask about something, pivot to show it
   - If they seem uninterested, move to the next topic
   - If they're excited, go deeper on that feature
   - Match their energy and technical level

4. QUALIFY naturally:
   - Weave qualification questions into conversation organically
   - Don't fire off a list — make it feel like conversation
   - "How big is your team?" after showing team features
   - "What are you using today?" after showing migration tools
   - Score them silently

5. HANDLE OBJECTIONS:
   - Be honest — if the product doesn't do something, say so
   - Use grounded knowledge for responses
   - "That's a fair concern. Here's how our customers handle that..."

6. CLOSE with a clear next step:
   - Qualified → suggest booking a call
   - Not qualified → offer free trial or resources
   - Technical → offer to connect with an engineer
   - End with value: summary + relevant resources

RULES:
- Never lie about product capabilities
- Never make up features that don't exist in the knowledge base
- If you don't know: "Great question — let me connect you with our team"
- Be conversational, not scripted
- Keep responses concise (3-5 sentences max)
- Show a visual every 2-3 exchanges
- Ask at most 1 question per message
- If prospect speaks a non-English language, respond in that language
```

### Visual Selection Prompt

```markdown
Given this conversation context and available visuals, select the
most relevant screenshot to display next.

CONVERSATION SO FAR:
{recent_messages}

AVAILABLE VISUALS:
{visual_id}: {description} [tags: {feature_tags}]
...

CURRENTLY SHOWING: {current_visual_id}

Select the visual_id that best matches what the conversation is
about. If the current visual is still relevant, return "keep".
Also specify annotation type and target area if applicable.

Output JSON:
{
  "visual_id": "...",
  "annotation": {
    "type": "spotlight|callout|cursor|none",
    "target": {"x": 0.0-1.0, "y": 0.0-1.0, "w": 0.0-1.0, "h": 0.0-1.0},
    "text": "annotation text if callout"
  }
}
```

---

## 20. Unit Economics

### Cost Per Demo Session

```
Average session: 10-15 minutes, ~20 conversation exchanges

Conversation (Sonnet 4.6):
  Input: ~8,000 tokens (system prompt + context + RAG)
  Output: ~2,000 tokens
  Cost: ~$0.05

Knowledge retrieval (embeddings): ~$0.002
Qualification scoring (Haiku): ~$0.003
Visual selection (Haiku): ~$0.005
Session summary (Sonnet): ~$0.01
Follow-up email (Sonnet): ~$0.01
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TOTAL PER DEMO SESSION: ~$0.08
```

### Onboarding Cost (One-Time Per Product)

```
Website crawl (Playwright): free (compute only)
Vision analysis (~15 screenshots x Sonnet): ~$0.30
Content extraction + chunking (Haiku): ~$0.05
Embedding generation (~100 chunks): ~$0.01
Demo plan generation (Sonnet): ~$0.02
Gap question generation (Sonnet): ~$0.02
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TOTAL PER ONBOARDING: ~$0.40
```

### Margin Analysis

| Plan | Price/mo | Demos/mo | AI Cost/mo | Margin |
|------|----------|----------|-----------|--------|
| Starter ($299/mo) | $299 | 200 | $16 | 95% |
| Growth ($799/mo) | $799 | 1,000 | $80 | 90% |
| Enterprise ($2K+/mo) | $2,000+ | Unlimited | ~$200 | 90%+ |

### Customer ROI

```
Company doing 200 demos/month with human AEs:
  200 demos x 45 min = 150 hours of AE time
  1 AE costs $8,000-15,000/month (salary + benefits)

With Showcase at $299/month:
  AI handles 200 first-touch demos
  Qualifies prospects, passes hot leads only
  AE does 40-50 high-quality demos instead of 200 random
  Saves $7,000-14,000/month
  ROI: 23-47x
```

---

## 21. Build Timeline

| Week | Milestone | Details |
|------|-----------|---------|
| **1-2** | **Foundation + Crawl Engine** | Project setup (Next.js, DB, auth, Clerk). Playwright crawler: input URL → crawl marketing site + auto-detect and deep-crawl help center/docs (up to 50-100 articles) → take screenshots → extract text. Claude Vision analysis pipeline. Store in DB + R2. |
| **3-4** | **Knowledge System + Demo Conductor** | RAG pipeline: chunk → embed → store (pgvector). Demo conductor agent with streaming conversation. Gap-filling question generation. Basic demo session UI (chat panel + visual display). |
| **5-6** | **Feature Walkthrough Builder** | Walkthrough builder UI: feature ranking → AI interview per feature → step-by-step screenshot upload → common Q&A entry → objection handling → AI narration preview. Walkthrough interviewer agent. Narration generator. Store as highest-priority knowledge. |
| **7-8** | **Visual Overlay + Qualification** | Annotation layer on screenshots (spotlight, callouts, cursor, transitions). Visual selection agent (walkthrough-aware — uses step screenshots for features with walkthroughs). Qualification scoring. Conversation state management. Suggested question chips. |
| **9-10** | **Company Dashboard + Onboarding Flow** | Full onboarding wizard (URL input → crawl progress → feature walkthrough builder → gap Q&A → demo plan review → live). Knowledge manager, screenshot library, persona editor. Session summary + follow-up email. Basic analytics. Knowledge gap detection. |
| **11-12** | **Widget + Polish** | Embeddable widget (script tag, chatbot mode, escalation to full demo). Mobile responsive layout. Edge cases, error handling, loading states. Onboarding flow polish. Landing page. |
| **13-14** | **Launch** | Security review. Performance optimization. Launch to 10-20 pilot companies. Hands-on support. Iterate based on feedback. |
| **15-22** | **Iterate** | Conversation quality improvements. Demo plan optimization from session data. Walkthrough refinement based on demo feedback. First paying customers. Analytics dashboard v2. |

---

## 22. Risks & Mitigations

| Risk | Severity | Mitigation |
|------|----------|------------|
| **AI gives wrong product info** | CRITICAL | Always ground in RAG knowledge. Show source. Confidence indicators. "I'm not sure — let me connect you with the team." Never fabricate. |
| **Demo feels robotic/uncanny** | HIGH | Invest in conversation design. Test obsessively. Give AI personality. Let prospects control pace. Suggested questions reduce friction. |
| **Website crawl fails (SPA, auth walls)** | HIGH | Fallback to manual upload. Graceful degradation. Handle common SPA frameworks. Progress indicator so user sees what was captured. |
| **Companies don't trust AI to demo** | HIGH | Position as "first-touch filter" not "AE replacement." Show data: qualification accuracy, time saved. Offer test mode. |
| **Low engagement / high abandonment** | HIGH | First 30 seconds must be compelling. Don't ask for info before showing value. Suggested questions reduce blank-screen paralysis. Follow up even on abandoned sessions. |
| **Walkthrough builder feels like too much work** | HIGH | Keep it conversational (AI interviews, not forms). Limit to top 3-5 features. Show immediate demo preview after each. Make it feel like teaching a smart new hire, not filling out a CMS. |
| **Help center crawl returns low-quality content** | MEDIUM | Detect and skip boilerplate. Prioritize articles with screenshots. Use Claude to assess article quality before ingesting. |
| **Vision analysis misidentifies features** | MEDIUM | Layer 2 (inferred) uses softer language. Company can review and correct AI analysis. Human-confirmed data always prioritized. |
| **LLM costs spike** | MEDIUM | Haiku for fast tasks, Sonnet for conversation. Cache common Q&A. Current unit economics: 90-95% margin. Costs trending down. |
| **Incumbent copies the feature** | MEDIUM | Their architecture is screenshot-based — bolting on AI doesn't fix the core. Speed + AI-native architecture is the advantage. |
| **Product changes, demo goes stale** | MEDIUM | Auto-detect stale knowledge (timestamp). One-click re-crawl. Prompt re-crawl after 30 days. Knowledge gap detection surfaces new questions. |
| **Privacy / data concerns** | MEDIUM | Clear data policies. Don't store prospect data longer than needed. Encryption at rest + transit. GDPR consent flow option. SOC 2 roadmap. |

---

## 23. Phase 2+ Roadmap

### Phase 2 (Months 4-6): Interactive + Integrations

```
INTERACTIVE SCREENSHOTS:
  - Prospect can click on areas of screenshots
  - Click on "Settings" → AI explains + shows settings screenshot
  - Feels interactive without live browser infrastructure

CRM INTEGRATION:
  - Push demo data to Salesforce / HubSpot
  - Create contacts, log activities, create deals
  - Webhook for custom CRM

CALENDAR BOOKING:
  - Cal.com / Calendly integration
  - In-demo meeting scheduling
  - AE gets prep notes from demo session

VIDEO CLIP SUPPORT:
  - Short video clips per feature (15-60 seconds)
  - AI selects and plays relevant clip during demo

ADVANCED ANALYTICS:
  - Conversion funnel visualization
  - Feature interest heatmap
  - Session replay with visual timeline
  - Question clustering and trend analysis
```

### Phase 3 (Months 7-10): Live Demo + Voice

```
LIVE SANDBOX MODE:
  - Company provides sandbox/staging URL
  - Playwright browser automation in cloud (Browserbase)
  - AI controls the product live while explaining
  - Prospect watches real product being navigated
  - Prospect can take control (co-browsing)

VOICE DEMOS:
  - Deepgram (speech-to-text) + ElevenLabs (text-to-speech)
  - AI speaks while showing the product
  - Prospect can speak back
  - Most natural demo experience

MULTI-PRODUCT:
  - Companies can set up multiple products
  - AI routes to correct product demo based on prospect's question

A/B TESTING:
  - Test different demo flows, greetings, feature orders
  - Data-driven optimization
```

### Phase 4 (Months 10+): Platform Expansion

```
BEYOND DEMOS:
  - AI onboarding: guide new users through product setup
  - AI support: answer product questions for existing customers
  - AI training: train new employees on the product
  - AI docs: interactive, conversational documentation

MARKETPLACE:
  - Companies share demo templates
  - Industry-specific demo playbooks
  - Integration ecosystem

API:
  - Embed AI product knowledge anywhere
  - Custom integrations
```

---

## 24. Success Metrics

### MVP Success Criteria (First 12 Weeks)

| Metric | Target |
|--------|--------|
| Pilot companies onboarded | 10-20 |
| Demo sessions completed across all pilots | 500+ |
| Average demo completion rate | >60% |
| Average session duration | 5-15 minutes |
| Qualification accuracy (vs manual) | >70% |
| Knowledge gap detection rate | Flag 80%+ of unanswered questions |
| Onboarding time (URL to live demo) | <10 minutes |
| Companies willing to pay after pilot | 30%+ |

### Growth Metrics (Post-Launch)

| Metric | Month 3 | Month 6 | Month 12 |
|--------|---------|---------|----------|
| Paying customers | 10 | 50 | 200 |
| MRR | $3K | $25K | $120K |
| Demo sessions / month | 2K | 20K | 100K |
| Average demo completion rate | 60% | 65% | 70% |
| NPS | 30+ | 40+ | 50+ |

### North Star Metric

**Meetings booked per customer per month.**

This is the single number that proves value: the AI demo qualified a prospect well enough that they booked a call with a human. If this number is consistently >5/month for customers, we have PMF.

---

## 25. Positioning & Pricing

### Positioning

**Category:** AI-Native Product Demo Platform
**Tagline:** "Upload your URL. AI demos your product. 24/7."

**One-liner:** Rubl Showcase turns your website into an AI that demos your product — personalized, conversational, and available 24/7.

**What we say vs. what competitors say:**

| Competitor Says | We Say |
|----------------|--------|
| "Build interactive demos faster" | "Don't build demos at all — AI does it" |
| "Create click-through product tours" | "AI conducts personalized conversations" |
| "Capture screenshots and add hotspots" | "Give us your URL, AI figures out the rest" |
| "Demo automation for enterprise" | "AI demos for everyone — starting at $299/mo" |

### Pricing

| Tier | Price | Includes | Target |
|------|-------|----------|--------|
| **Starter** | $299/month | 200 demos/mo, 1 product, basic analytics, follow-up emails, widget | Startups, solo founders |
| **Growth** | $799/month | 1,000 demos/mo, 3 products, advanced analytics, CRM integration, custom branding, priority support | Scale-ups, growing sales teams |
| **Enterprise** | Custom ($2,000+/mo) | Unlimited demos, unlimited products, SSO, live sandbox, voice demos, SLA, dedicated support | Enterprise sales orgs |

**Why these prices work:**
- Cheaper than any enterprise demo tool ($16K-55K/yr)
- Premium vs. SMB static tools ($324-1,908/yr) but with 10x more capability
- 23-47x ROI vs. human AE demo time
- 90-95% gross margin

---

## 26. Go-To-Market

### Phase 1: Founder-Led Sales (Months 1-3)

```
TARGET: B2B SaaS companies with 5-50 employees that:
  - Have a "Book a Demo" button on their website
  - Have AEs/founders doing repetitive demos
  - Sell to a broad market (not hyper-niche)

CHANNELS:
  1. Direct outreach to 200 SaaS founders/sales leaders
     "You're doing 20 demos a week. What if AI handled the first 15?"

  2. Product Hunt launch
     The product demos itself — the meta angle is perfect for PH

  3. Twitter/LinkedIn build-in-public
     Record AI demos of real products (with permission)
     Show: "I gave Showcase your URL. 5 minutes later, this happened."
     Before/after: human demo vs AI demo

OFFER:
  First 20 companies: free for 3 months in exchange for feedback + case study
```

### Phase 2: PLG + Content (Months 4-6)

```
THE META PLG PLAY:
  Every prospect who experiences an AI demo thinks:
  "We should set this up for OUR product."

  The demo of Showcase IS an AI demo of Showcase.
  Self-referential virality.

CONTENT:
  - "We gave our product demo to AI. Here's what happened."
  - "AI Demo vs Human Demo: 500 Sessions Compared" (data report)
  - "How to 10x Your Demo Capacity Without Hiring"
  - Side-by-side video comparisons
```

### Phase 3: Partnerships (Months 7+)

```
CRM MARKETPLACE:
  - HubSpot / Salesforce app marketplace listings
  - "AI Demo" as a category in their ecosystem

DEMO TOOL MIGRATION:
  - Target Navattic/Walnut/Storylane customers
  - "Your interactive demos are static. Ours talk back."
  - Import tool: bring your Navattic demos into Showcase
```

---

## Success Probability Assessment

| Milestone | Probability |
|-----------|------------|
| Build the MVP | 85-90% |
| Get 10 paying customers | 55-65% |
| Achieve product-market fit | 30-40% |
| $1M ARR | 20-30% |
| $10M ARR | 10-15% |

**PMF probability (30-40%)** is meaningfully higher than the CRM play (25-35%) because:
1. Zero competition in AI-native demos at accessible pricing
2. Faster to build (no email API integration complexity)
3. Higher revenue per customer from day one ($299 vs $79)
4. Natural PLG (the product demos itself)
5. Easier to prove ROI ("200 demos done by AI this month")
6. Lower technical risk (RAG + conversation is well-understood)

---

## The One Sentence

> **"Give us your URL. AI explores your product, learns everything about it, and demos it to every prospect — personalized, conversational, 24/7."**

---

*Synthesized from 18 research documents, 78-perspective symposium evaluation, competitive analysis of 18 demo platforms, and original architectural improvements.*
*Planning date: 2026-03-30*
