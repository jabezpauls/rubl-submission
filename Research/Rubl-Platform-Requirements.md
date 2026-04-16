# Rubl Platform: Comprehensive Requirements Document

> **Version:** 1.0
> **Date:** March 2026
> **Product:** Rubl — AI-First Revenue Intelligence Platform
> **Purpose:** Define the complete feature set, architecture, integration strategy, and build sequence for all three Rubl products.
> **Source Documents:** AI-First CRM Research, Implementation Approaches, Demo Platform Analysis, Competitive Analysis

---

## Table of Contents

1. [Product Overview & Vision](#1-product-overview--vision)
2. [Core Architecture](#2-core-architecture)
3. [Rubl CRM Requirements](#3-rubl-crm-requirements)
4. [Rubl Studio Requirements](#4-rubl-studio-requirements)
5. [Rubl Showcase Requirements](#5-rubl-showcase-requirements)
6. [AI Agent System](#6-ai-agent-system)
7. [Data Architecture](#7-data-architecture)
8. [Integration Architecture](#8-integration-architecture)
9. [Authentication & Authorization](#9-authentication--authorization)
10. [Infrastructure & Deployment](#10-infrastructure--deployment)
11. [Build Sequence](#11-build-sequence)
12. [Success Metrics](#12-success-metrics)

---

## 1. Product Overview & Vision

### 1.1 What is Rubl

Rubl is an AI-first revenue intelligence platform that combines three integrated products under one brand:

- **Rubl CRM** — An invisible CRM that auto-captures sales interactions and delivers daily intelligence
- **Rubl Studio** — An AI marketing agent that generates, edits, and publishes brand-consistent content
- **Rubl Showcase** — An AI demo platform where AI conducts interactive product demos 24/7

These three products share a unified user identity, a shared AI agent layer, and a common data infrastructure. Together, they form a flywheel: CRM data informs Studio campaigns, Studio content feeds Showcase demos, and Showcase demo data flows back into the CRM as enriched leads.

### 1.2 The Core Thesis

The CRM market is $89B+ and fundamentally broken:

- **55%** of CRM implementations fail
- **76%** of CRM data is inaccurate
- **37%** of staff fabricate CRM data
- **71%** of reps say they spend too much time on data entry
- Sales rep quota attainment dropped from 44% (2019) to 28% (2023) despite billions spent on CRM

The root cause is a **principal-agent problem**: CRMs are built for managers (reporting, oversight) but operated by reps (data entry, workflow). The person doing the work gets zero value from the system.

**Rubl's answer:** Flip the value equation. AI captures data automatically. Reps get an AI chief of staff. Managers get clean dashboards as a side effect. Nobody touches a form.

### 1.3 Three Non-Negotiables

| Principle | What It Means |
|-----------|---------------|
| **Zero manual data entry** | If reps still type into fields, we're just another CRM. Every interaction is auto-captured from email, calendar, calls. |
| **Value to the rep FIRST** | The rep gets briefings, coaching, deal intelligence, and next-best-action suggestions. The manager gets clean data as a side effect. |
| **5-minute time-to-value** | Sign up with Google, grant Gmail + Calendar access, see your auto-populated pipeline immediately. No consultants, no 3-month rollout. |

### 1.4 The Three Products

#### Rubl CRM — "The Invisible CRM"

The CRM that builds itself. Connect your Gmail and Calendar, and Rubl auto-captures every sales interaction, extracts contacts, detects deals, infers deal stages, and delivers a daily action plan. Reps never "use" the CRM — they just sell.

**Exists today as:** Django 5 backend + React 18 frontend with AI chat, HubSpot sync, Gmail sending, pipeline management. Needs enhancement for auto-capture, intelligence, and briefings.

#### Rubl Studio — "The Marketing Engine"

An AI marketing agent that generates images, plans campaigns, learns your brand, and publishes content across platforms. Tied to CRM contacts and deals for targeted marketing.

**Exists today as:** Next.js 16 app with Konva.js editor, 15 AI tools, campaign management, brand kit, social publishing, performance tracking. Feature-complete for MVP, needs CRM integration.

#### Rubl Showcase — "The AI Demo Agent"

Companies upload product knowledge. Prospects get interactive, conversational AI demos — available 24/7, personalized to their role and needs, qualifying while demoing. Demo data flows into the CRM as enriched leads.

**Does not exist yet.** To be built as a new Next.js app.

### 1.5 The Integration Flywheel

```
                        ┌─────────────────────┐
                        │     RUBL CRM        │
                        │  (contacts, deals,   │
                        │   pipeline, intel)   │
                        └──────┬──────┬───────┘
                               │      │
              Contact segments │      │ Demo data as
              for targeting    │      │ enriched leads
                               │      │
                    ┌──────────▼┐    ┌▼──────────────┐
                    │  RUBL     │    │  RUBL          │
                    │  STUDIO   │    │  SHOWCASE      │
                    │           │    │                │
                    │ (content, │    │ (AI demos,     │
                    │  campaigns│    │  qualification,│
                    │  brand)   │    │  analytics)    │
                    └─────┬─────┘    └───────┬────────┘
                          │                  │
                          │  Brand assets    │
                          │  for demo visuals│
                          └──────────────────┘

CROSS-PRODUCT DATA FLOWS:
  CRM → Studio:    Contact segments, deal stage context for campaign targeting
  Studio → CRM:    Campaign engagement metrics, content attribution to deals
  CRM → Showcase:  Company brand kit, sales rep info for handoff
  Showcase → CRM:  Prospect profiles, qualification scores, demo transcripts as activities
  Studio → Showcase: Brand assets (images, logos, colors) for demo visuals
  All → Briefing:  CRM daily briefing aggregates data from all three products
```

### 1.6 Target Customer

| Segment | Description | Products Used |
|---------|-------------|---------------|
| **Primary:** SaaS Sales Teams (5-50 reps) | Series A-C, currently on Salesforce/HubSpot, frustrated with data entry and tool sprawl | CRM + Studio + Showcase |
| **Secondary:** SMB Sales Teams (1-5 reps) | Solo founders and small teams, want a simple CRM that works | CRM + Showcase |
| **Tertiary:** Marketing Teams | Need AI content generation and campaign management | Studio standalone |
| **Future:** Agencies | Manage multiple client brands | Studio multi-brand |

### 1.7 User Personas

| Persona | Primary Product | Key Need |
|---------|----------------|----------|
| **Sales Rep** | CRM | "Stop making me enter data. Tell me what to do next." |
| **Sales Manager / VP** | CRM | "Give me accurate forecasts without nagging my team." |
| **Marketing Manager** | Studio | "Generate on-brand content at scale, tied to pipeline." |
| **RevOps / Admin** | CRM + Showcase | "Unified data across sales and marketing, easy to set up." |
| **Founder / CEO** | All three | "One platform that handles sales, marketing, and demos." |
| **Prospect** (external) | Showcase | "Let me see the product now, on my terms, without waiting." |

### 1.8 Positioning

**Not** "a CRM" — the word triggers negative reactions.

**Position as:** "Revenue Intelligence Platform" or "AI Sales Copilot"

**Competitive differentiation:** The only platform where CRM data is auto-captured, marketing content is AI-generated, and product demos are AI-conducted — all sharing the same intelligence layer.

**Tagline candidates:**
- "The CRM that builds itself."
- "Stop entering data. Start closing deals."
- "Your AI sales team — CRM, marketing, and demos, all on autopilot."

---

## 2. Core Architecture

### 2.1 Architectural Decision: Keep Django CRM + Add AI Agent Service

The CRM exists as a Django 5 + React 18 application. Studio exists as Next.js 16. Rather than rewriting the CRM, we add a new **AI Agent Service** as the shared intelligence layer.

**Decision:** Hybrid polyglot architecture

| Service | Stack | Role |
|---------|-------|------|
| **CRM Backend** | Django 5 + DRF | CRUD, OAuth integrations, Gmail/Calendar sync, existing AI chat |
| **CRM Frontend** | React 18 + Vite + Zustand | CRM UI, pipeline, dashboard, chat |
| **Studio** | Next.js 16 + Prisma + Konva.js | Marketing agent, image generation, campaigns |
| **Showcase** | Next.js (new) + Prisma | AI demo platform, knowledge ingestion, prospect experience |
| **AI Agent Service** | Node.js + TypeScript + Inngest | Shared intelligence layer: all AI agents, event orchestration, cross-product queries |

**Why this works:**
- Preserves the existing Django CRM (no rewrite risk)
- All new AI work is TypeScript/Node.js with Inngest (best tooling for AI agent orchestration)
- Showcase and Studio are both Next.js (shared patterns, potential shared component library)
- AI Agent Service centralizes all Claude API calls (single billing, rate limiting, prompt management)
- Each service owns its domain but the Agent Service can query all databases for cross-product intelligence

### 2.2 Service Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        NGINX REVERSE PROXY                           │
│                                                                      │
│   /           → CRM Frontend (React + Vite, port 4004)              │
│   /api/       → CRM Backend (Django, port 4003)                     │
│   /studio/    → Rubl Studio (Next.js, port 4000)                    │
│   /showcase/  → Rubl Showcase (Next.js, port TBD)                   │
│   /agents/    → AI Agent Service (Node.js, port TBD)                │
│   /s3/        → MinIO S3 Storage (port 4005)                        │
└───────────────┬──────┬──────┬──────┬──────┬──────┬──────────────────┘
                │      │      │      │      │      │
         ┌──────▼──┐ ┌─▼────┐│┌─────▼──┐┌──▼─────┐│┌──────────────┐
         │CRM      │ │CRM   │││Studio  ││Showcase│││AI Agent      │
         │Frontend │ │Back- │││(Next)  ││(Next)  │││Service       │
         │(React)  │ │end   │││        ││        │││(Node+Inngest)│
         │         │ │(Djng)│││        ││        │││              │
         │Zustand  │ │DRF   │││Prisma  ││Prisma  │││Claude API    │
         │Tailwind │ │Claude│││Gemini  ││pgvector│││Event Router  │
         │Capacitor│ │      │││Konva   ││        │││Multi-Agent   │
         └─────────┘ └──┬───┘│└───┬────┘└───┬────┘│└──────┬───────┘
                        │    │    │         │     │       │
                ┌───────▼────▼────▼─────────▼─────▼───────▼────────┐
                │                SHARED INFRASTRUCTURE               │
                │                                                    │
                │  ┌────────────────┐  ┌─────────┐  ┌────────────┐ │
                │  │ PostgreSQL 16  │  │ Redis 7 │  │ MinIO S3   │ │
                │  │                │  │         │  │            │ │
                │  │ rubl_crm       │  │ Cache   │  │ Images     │ │
                │  │ rubl_studio    │  │ Sessions│  │ Documents  │ │
                │  │ rubl_showcase  │  │ Queues  │  │ Uploads    │ │
                │  │ + pgvector     │  │ Pub/Sub │  │            │ │
                │  └────────────────┘  └─────────┘  └────────────┘ │
                └──────────────────────────────────────────────────┘
```

### 2.3 AI Agent Service — The Central Intelligence Layer

This is the most important new component. It sits between all three products and orchestrates AI operations.

**Responsibilities:**
- Owns all Claude API interactions (single billing point, rate limiting, cost tracking)
- Hosts all AI agent definitions (capture, extract, enrich, summarize, intelligence, briefing, demo conductor)
- Event-driven orchestration via Inngest (pipelines, scheduled jobs, retries)
- Cross-product data queries (reads from all three PostgreSQL databases)
- Exposes REST API endpoints for CRM, Studio, and Showcase to trigger agent operations
- Manages prompt templates (version-controlled, A/B testable)

**Internal architecture:**

```
AI AGENT SERVICE
├── API Layer (Express/Fastify)
│   ├── POST /agents/capture/trigger      — CRM triggers email/calendar capture
│   ├── POST /agents/extract              — Process raw interaction
│   ├── POST /agents/briefing/generate    — Generate daily briefing
│   ├── POST /agents/demo/start           — Showcase starts demo session
│   ├── POST /agents/demo/message         — Showcase sends prospect message
│   ├── POST /agents/conversational       — CRM chat query
│   └── GET  /agents/health               — Health check
│
├── Inngest Event Handlers
│   ├── email.received       → Extract Agent pipeline
│   ├── meeting.ended        → Summarize Agent
│   ├── contact.created      → Enrich Agent
│   ├── deal.stage_changed   → Intelligence Agent (re-score)
│   ├── deal.stalled         → Alert generation
│   ├── schedule.morning     → Briefing Agent (daily cron)
│   ├── demo.session_started → Demo Conductor Agent
│   ├── demo.session_message → Demo Conductor Agent (continue)
│   └── campaign.published   → CRM activity logging
│
├── Agents (see Section 6)
│   ├── capture/
│   ├── extract/
│   ├── enrich/
│   ├── summarize/
│   ├── intelligence/
│   ├── briefing/
│   ├── conversational/
│   ├── demo-conductor/
│   └── action/ (Phase 2)
│
├── Shared
│   ├── claude-client        — Anthropic SDK wrapper with cost tracking
│   ├── model-selector       — Route to Haiku/Sonnet based on task
│   ├── prompt-templates     — Version-controlled prompt library
│   └── db-clients           — Connections to all three databases
│
└── Inngest Client + Functions
```

### 2.4 Event Taxonomy

All events flow through Inngest. This is the complete taxonomy:

**CRM Events:**
| Event | Trigger | Consumer |
|-------|---------|----------|
| `email.received` | Gmail push notification / poll | Extract Agent |
| `email.sent` | Gmail send confirmation | Activity logger |
| `meeting.started` | Calendar event time reached | Meeting prep notifier |
| `meeting.ended` | Calendar event end time passed | Summarize Agent |
| `contact.created` | Extract Agent or manual creation | Enrich Agent |
| `contact.enriched` | Enrich Agent completion | CRM update |
| `deal.created` | Deal detection or manual creation | Intelligence Agent |
| `deal.stage_changed` | AI inference or manual update | Intelligence Agent |
| `deal.stalled` | Intelligence Agent detection | Alert generation |
| `deal.score_updated` | Intelligence Agent scoring | CRM update, Briefing |
| `briefing.generated` | Daily cron (7am user TZ) | Email + in-app delivery |
| `activity.logged` | Any captured interaction | Timeline update |

**Studio Events:**
| Event | Trigger | Consumer |
|-------|---------|----------|
| `campaign.created` | Studio campaign creation | CRM activity log |
| `campaign.published` | Social publishing | CRM activity log, Performance tracking |
| `campaign.metrics_updated` | Social API polling | Intelligence Agent (deal attribution) |
| `content.generated` | Image/copy generation | Usage tracking |

**Showcase Events:**
| Event | Trigger | Consumer |
|-------|---------|----------|
| `demo.session_started` | Prospect opens demo | Demo Conductor Agent |
| `demo.session_message` | Prospect sends message | Demo Conductor Agent |
| `demo.session_ended` | Prospect leaves or AI concludes | CRM contact/activity creation |
| `demo.prospect_qualified` | Qualification score threshold met | CRM deal creation, AE notification |
| `demo.meeting_booked` | Prospect books a call | CRM calendar event, AE notification |

### 2.5 Inter-Service Communication

| From | To | Method | Use Case |
|------|----|--------|----------|
| CRM Backend → Agent Service | REST API | Trigger capture, request briefing, conversational queries |
| Studio → Agent Service | REST API | Request cross-product data for campaigns |
| Showcase → Agent Service | REST API + WebSocket | Demo session messages (real-time streaming) |
| Agent Service → CRM Backend | REST API (Django endpoints) | Create/update contacts, deals, activities |
| Agent Service → CRM DB | Direct PostgreSQL read | Query contacts, deals for briefings |
| Agent Service → Studio DB | Direct PostgreSQL read | Query campaigns, performance for briefings |
| Agent Service → Showcase DB | Direct PostgreSQL read | Query demo sessions for briefings |
| Agent Service → Redis | Pub/Sub | Real-time notifications to CRM/Studio frontends |

---

## 3. Rubl CRM Requirements

### 3.1 Current State

**What exists today:**

| Component | Status | Details |
|-----------|--------|---------|
| User auth | Complete | Django SimpleJWT, email/password, Google OAuth planned |
| Contact CRUD | Complete | Create, search, update, with company/title/lifecycle |
| Deal pipeline | Complete | Kanban view, stages, drag-drop, value tracking |
| Task management | Complete | Create, list, complete, priority, due dates |
| Activity logging | Complete | Manual logging of calls, meetings, notes, emails |
| AI chat interface | Complete | Claude-powered, 15+ tool-calling functions |
| HubSpot integration | Complete | Full OAuth, bidirectional sync, CRUD |
| Gmail integration | Partial | OAuth for sending only; read/push not implemented |
| Dashboard | Complete | Pipeline stats, task summary, quick actions |
| Onboarding | Complete | Multi-step wizard, CRM mode selection |
| PWA + Mobile | Complete | Capacitor for Android, installable PWA |
| Dark/light theme | Complete | Auto/manual switching |
| STT Service | Exists | FastAPI speech-to-text service (port 8001) |

**What is missing (required for the vision):**

| Component | Status | Priority |
|-----------|--------|----------|
| Gmail read + push notifications | Not started | Tier 1 |
| Google Calendar sync | Not started | Tier 1 |
| Auto email classification | Not started | Tier 1 |
| Entity extraction from emails | Not started | Tier 1 |
| Auto-contact creation | Not started | Tier 1 |
| Auto-activity logging | Not started | Tier 1 |
| Deal detection from emails | Not started | Tier 1 |
| Deal stage inference | Not started | Tier 1 |
| Daily briefing generation | Scaffolded (UI exists, generation missing) | Tier 1 |
| Meeting prep notes | Not started | Tier 1 |
| 5-minute onboarding | Partial (needs Google OAuth + auto-scan) | Tier 1 |
| Contact enrichment | Not started | Tier 2 |
| Signal-based forecasting | Not started | Tier 2 |
| AI-drafted communications | Partial (email drafting exists) | Tier 2 |
| Team/collaboration | Not started | Tier 2 |
| Deal health scoring | Not started | Tier 2 |
| Salesforce integration | Not started | Tier 3 |
| Outlook integration | Not started | Tier 3 |
| Slack integration | Not started | Tier 3 |
| Call recording integration | Not started | Tier 3 |

### 3.2 Tier 1: Existential — Must Ship

These features define whether Rubl is a real AI-first CRM or just another form-based CRM with a chatbot. Without these, the thesis is unproven.

---

#### 3.2.1 Zero-Input Data Capture

**Requirement:** Every sales interaction is automatically captured, classified, and stored — without any rep action.

**Gmail Read Integration:**
- REQ-CRM-001: Implement Gmail API read access (scope: `gmail.readonly`)
- REQ-CRM-002: Register Gmail push notifications (webhook) for real-time incoming email detection
- REQ-CRM-003: Implement polling fallback (every 2-5 minutes) as safety net for missed webhooks
- REQ-CRM-004: History sync — on first connection, scan and process the last 90 days of email
- REQ-CRM-005: Incremental sync using Gmail `historyId` for delta updates
- REQ-CRM-006: Parse email content — extract headers, body (handle multipart MIME), inline images, and attachments
- REQ-CRM-007: Deduplicate emails by `messageId` to prevent double-processing
- REQ-CRM-008: Handle Gmail API rate limits (250 quota units/user/second) with backoff
- REQ-CRM-009: Webhook renewal — Gmail push notification registration expires every 7 days; auto-renew

**Google Calendar Integration:**
- REQ-CRM-010: Implement Google Calendar API sync (scope: `calendar.readonly`)
- REQ-CRM-011: Sync existing events (past 90 days + next 30 days) on first connection
- REQ-CRM-012: Watch for changes via Calendar API push notifications
- REQ-CRM-013: Extract attendees from calendar events (name, email)
- REQ-CRM-014: Cross-reference attendees with existing CRM contacts
- REQ-CRM-015: Auto-create contacts for new external attendees (not from user's own domain)
- REQ-CRM-016: Detect meeting end time and trigger post-meeting processing
- REQ-CRM-017: Track meeting attendance status (accepted, declined, tentative)

**AI Email Classification:**
- REQ-CRM-018: Classify every email as sales-related or not (binary classification)
- REQ-CRM-019: Use Claude Haiku for classification (target: <500ms latency, >98% accuracy)
- REQ-CRM-020: Classification criteria — is this email part of a sales conversation? (lead, opportunity, negotiation, customer success)
- REQ-CRM-021: Allow users to correct misclassifications; store corrections as training signal
- REQ-CRM-022: Process only sales-related emails through the full extraction pipeline (cost optimization)

**Entity Extraction:**
- REQ-CRM-023: Extract from every sales email: contact names, email addresses, titles, companies
- REQ-CRM-024: Extract deal signals: budget mentions, timeline references, decision maker identification, competitor mentions, objection language
- REQ-CRM-025: Extract action items: follow-ups, deliverables, deadlines (with owner attribution)
- REQ-CRM-026: Analyze sentiment: positive, neutral, negative (prospect's tone, not sender's)
- REQ-CRM-027: Generate 2-3 sentence summary of each email
- REQ-CRM-028: Infer deal stage indicators from language patterns (prospecting, qualification, demo, proposal, negotiation, closing)
- REQ-CRM-029: Confidence scoring on every extraction (0-100); flag low-confidence (<70%) for human review
- REQ-CRM-030: Process emails through the pipeline: classify → extract → summarize → store (orchestrated via Inngest)

**Auto-Contact Creation:**
- REQ-CRM-031: Automatically create contact records from extracted email entities
- REQ-CRM-032: Fuzzy deduplication — match against existing contacts by email, name + company, phone
- REQ-CRM-033: Merge logic — if duplicate found, update existing record with new information (don't create duplicate)
- REQ-CRM-034: Source tracking — mark auto-created contacts as `source: auto_captured` (vs. manual, enriched, imported)
- REQ-CRM-035: Contact records include: name, email, title, company, first interaction date, last interaction date

**Auto-Activity Logging:**
- REQ-CRM-036: Every classified sales email creates an activity record in the timeline
- REQ-CRM-037: Every calendar meeting creates an activity record with attendees
- REQ-CRM-038: Activities linked to contacts and deals (auto-associated by email thread, contact match, or deal context)
- REQ-CRM-039: Activities show AI-generated summary (not raw email body) by default
- REQ-CRM-040: Raw content accessible on click/expand but stored separately (privacy consideration)
- REQ-CRM-041: Activity timeline shows a unified feed: emails, meetings, notes, calls — all auto-logged

**Auto-Deal Detection:**
- REQ-CRM-042: Detect new deal opportunities from email conversation patterns (budget + timeline + authority signals)
- REQ-CRM-043: Auto-create deal records with: name (derived from company + context), estimated value (from budget signals), inferred stage
- REQ-CRM-044: Deal stage inference from conversation language using Claude Sonnet (target: >75% accuracy ±1 stage)
- REQ-CRM-045: AI confidence scoring on deal stage ("Stage: Negotiation — 82% confidence")
- REQ-CRM-046: Auto-link deals to contacts and companies based on email participants
- REQ-CRM-047: Allow one-click correction of deal stage by rep; log corrections for model improvement

**Voice-to-CRM:**
- REQ-CRM-048: Integrate with existing STT service (port 8001) for voice note capture
- REQ-CRM-049: Transcribed voice notes processed through the same extraction pipeline (entities, action items, summary)
- REQ-CRM-050: Voice notes create activity records linked to relevant contacts/deals

---

#### 3.2.2 Daily Intelligence Briefings

**Requirement:** Every morning, reps get an actionable briefing that tells them exactly what to focus on. No guessing.

- REQ-CRM-051: Generate personalized daily briefing for each user at their configured time (default: 7am local)
- REQ-CRM-052: Briefing content includes:
  - **Urgent deals** — deals with declining health scores, stalled activity, upcoming close dates
  - **Overdue follow-ups** — action items from emails/meetings not yet completed
  - **Today's meetings** — prep context for each meeting (last interaction summary, contact info, deal status, open questions)
  - **New activity** — key emails/interactions since last briefing
  - **Opportunities** — positive signals detected (new stakeholder engaged, competitor mentioned, budget confirmed)
- REQ-CRM-053: Briefing references data from all three products (CRM deals + Studio campaign metrics + Showcase demo sessions)
- REQ-CRM-054: Delivery channels: in-app (home page), email digest, (future: Slack)
- REQ-CRM-055: Track briefing engagement — open rate, click-through on recommendations, actions taken
- REQ-CRM-056: Allow user to request on-demand briefing via chat ("What should I focus on today?")

**Meeting Prep Notes:**
- REQ-CRM-057: Auto-generate meeting prep 30 minutes before each calendar meeting with external contacts
- REQ-CRM-058: Prep includes: attendee profiles, last interaction summary, deal status, open action items, suggested talking points
- REQ-CRM-059: Deliver prep via in-app notification + email
- REQ-CRM-060: If attendee recently completed a Showcase demo, include demo highlights (questions asked, features interested in, qualification score)

---

#### 3.2.3 Rep-First Value

**Requirement:** The CRM gives reps more than it takes. Every feature is designed to help the rep sell, not to help the manager report.

- REQ-CRM-061: Post-meeting summary auto-generated from meeting context (attendees, calendar description, recent email thread) — rep reviews/edits, not writes from scratch
- REQ-CRM-062: Next-best-action suggestions after every interaction ("Send follow-up to Sarah about pricing", "Schedule demo with VP of Eng", "Loop in your SE")
- REQ-CRM-063: Deal health scoring (0-100) based on behavioral signals:
  - Email response velocity (are they responding faster/slower?)
  - Meeting frequency trend (increasing/decreasing?)
  - Stakeholder engagement breadth (how many people from their team are engaging?)
  - Sentiment trajectory (trending positive/negative?)
  - Time in current stage (how long compared to historical avg?)
  - Action item completion (are they doing what they said they'd do?)
- REQ-CRM-064: At-risk deal alerts — proactive notification when a deal's health score drops below threshold
- REQ-CRM-065: "Forgotten follow-up" detection — flag action items from emails that are overdue
- REQ-CRM-066: Relationship mapping — show who on the prospect team is engaged, who's the champion, who's the blocker (inferred from email patterns)

---

#### 3.2.4 5-Minute Onboarding

**Requirement:** New user goes from signup to seeing value in under 5 minutes.

- REQ-CRM-067: Google OAuth sign-up (one click — creates account from Google profile)
- REQ-CRM-068: During OAuth, request Gmail + Calendar scopes in a single consent flow
- REQ-CRM-069: On first connect, trigger background scan of last 90 days of email
- REQ-CRM-070: Processing status UI — show progress ("Scanning emails... Found 47 contacts, 12 potential deals...")
- REQ-CRM-071: Within 3 minutes, user sees auto-populated: contact list, deal pipeline, activity timeline
- REQ-CRM-072: Default pipeline stages created automatically (Identified, Qualified, Proposal, Negotiation, Closed Won, Closed Lost)
- REQ-CRM-073: Skip-able guided tour highlighting key features (briefing, pipeline, chat)
- REQ-CRM-074: For existing HubSpot/Salesforce users — one-click import (OAuth + sync, already exists for HubSpot)

---

### 3.3 Tier 2: Critical — Drive Retention and Revenue

These features differentiate Rubl from basic AI CRM attempts and drive long-term retention.

---

#### 3.3.1 Contact Enrichment

- REQ-CRM-075: Auto-enrich new contacts from external sources (Clearbit, Apollo, People Data Labs)
- REQ-CRM-076: Enrichment data: job title, company size, industry, funding stage, tech stack, LinkedIn profile, phone number
- REQ-CRM-077: Company enrichment from domain: company name, size range, industry, headquarters, annual revenue
- REQ-CRM-078: Job change detection — alert when a contact's title/company changes (check monthly)
- REQ-CRM-079: Data quality scoring per contact (0-100 based on field completeness and recency)
- REQ-CRM-080: Enrichment caching with TTL (cache API responses for 30 days to minimize cost)
- REQ-CRM-081: Rate limiting for enrichment APIs (respect provider quotas)

#### 3.3.2 Signal-Based Forecasting

- REQ-CRM-082: Forecast pipeline based on behavioral signals (not rep-entered probability)
- REQ-CRM-083: Win probability per deal based on: email velocity, meeting frequency, stakeholder count, sentiment, stage duration, historical win patterns
- REQ-CRM-084: Expected close date prediction from conversation signals
- REQ-CRM-085: Confidence interval on every forecast ("$1.2M pipeline, 70-85% confidence range")
- REQ-CRM-086: Anomaly detection — flag deals that deviate from historical patterns
- REQ-CRM-087: Manager dashboard with forecast visualization, pipeline velocity, rep performance comparison

#### 3.3.3 AI-Drafted Communications

- REQ-CRM-088: AI drafts follow-up emails after meetings (using meeting context + action items)
- REQ-CRM-089: AI drafts personalized outbound emails (using contact profile + deal context)
- REQ-CRM-090: Email draft approval workflow — rep reviews, edits, and approves before sending (existing `PendingEmail` model supports this)
- REQ-CRM-091: Configurable autonomy levels:
  - Level 1: AI drafts, rep reviews everything
  - Level 2: AI auto-sends routine follow-ups (status updates, scheduling), rep reviews substantive emails
  - Level 3: AI runs autonomously with post-hoc review (future)
- REQ-CRM-092: Email personalization from CRM data — reference specific conversations, deal details, mutual connections
- REQ-CRM-093: Template management — save and reuse successful email patterns

#### 3.3.4 Team & Collaboration

- REQ-CRM-094: Organization model — top-level container for all team data
- REQ-CRM-095: Team creation within organization (e.g., "Enterprise Sales", "SMB Sales")
- REQ-CRM-096: User roles: Owner, Admin, Manager, Member
- REQ-CRM-097: Contact/deal ownership — assign contacts and deals to specific reps
- REQ-CRM-098: Shared pipeline visibility — managers see all deals, reps see their own (configurable)
- REQ-CRM-099: Manager dashboard — aggregate pipeline view, rep activity metrics, forecast comparison
- REQ-CRM-100: Admin controls — invite/remove members, manage integrations, configure pipeline stages
- REQ-CRM-101: Activity feed filter — view activities by rep, team, or all

---

### 3.4 Tier 3: Expansion — Future Revenue Drivers

These features expand the TAM and build competitive moat. Not required for initial PMF.

#### 3.4.1 Additional Integrations

- REQ-CRM-102: Salesforce OAuth + bidirectional sync (contacts, deals/opportunities, activities)
- REQ-CRM-103: Pipedrive OAuth + sync
- REQ-CRM-104: Outlook/Microsoft 365 integration (email read + calendar sync)
- REQ-CRM-105: Slack integration — daily briefing delivery, deal alerts, slash commands for quick CRM queries
- REQ-CRM-106: Phone/call recording integration (Gong, Zoom, or native) — transcription → extraction pipeline
- REQ-CRM-107: Webhook API — let external tools push data into Rubl

#### 3.4.2 Advanced Intelligence

- REQ-CRM-108: Win/loss analysis — pattern detection across historical deals
- REQ-CRM-109: Rep coaching suggestions — "Reps who win deals like this typically do X at this stage"
- REQ-CRM-110: Competitive intelligence — track competitor mentions across all conversations
- REQ-CRM-111: Buying committee mapping — identify all stakeholders and their roles (champion, blocker, decision maker, influencer)
- REQ-CRM-112: Custom fields and objects — let users define their own data model extensions
- REQ-CRM-113: API for external integrations — REST API with API key auth for third-party tools

---

## 4. Rubl Studio Requirements

### 4.1 Current State

Studio is feature-complete for its initial scope. It exists as a fully functional Next.js 16 application.

**Existing capabilities:**
- AI marketing agent with 15 tools (generate_image, create_campaign, plan_campaign, analyze_campaign, etc.)
- Image generation (text-to-image) with 25+ format presets (Instagram, Facebook, LinkedIn, X, YouTube, Pinterest, A4 print)
- Konva.js canvas editor with layers, text overlay, background editing
- Campaign management with content calendar, status pipeline (planned → generating → review → approved → scheduled → published)
- Brand Kit system (colors, fonts, logos, voice tone, keywords)
- Brand Memory (auto-learns visual preferences from user favorites)
- Batch generation (multi-variant creation)
- Social publishing (Meta, LinkedIn, X) with performance tracking
- Workflow engine with multi-step execution, approval gates, dependency chains
- Credit-based usage tracking with subscription model
- Agent-driven dashboard with quick actions
- Auth via CRM JWT (auto-provisions Studio user)

### 4.2 CRM Integration Requirements (New)

These are the features needed to connect Studio to the CRM data layer.

- REQ-STU-001: **CRM Contact Segments for Campaign Targeting** — When creating a campaign, ability to select CRM contact segments (by deal stage, industry, company size, lifecycle stage). Agent Service provides this data via API.
- REQ-STU-002: **Campaign-to-Deal Attribution** — Track which Studio campaigns influenced which CRM deals. When a CRM contact engages with Studio-published content, log as CRM activity and attribute to their deal.
- REQ-STU-003: **Briefing Integration** — CRM daily briefings include Studio campaign performance metrics ("Your LinkedIn campaign 'Q1 Launch' generated 2,400 impressions and 3 new leads yesterday")
- REQ-STU-004: **Brand Kit Sync** — When CRM onboarding includes a company domain, auto-crawl the company website and pre-populate the Studio brand kit (logo, colors, fonts, tone)
- REQ-STU-005: **Showcase Asset Sharing** — Showcase demo visuals can pull from Studio brand kit (logo, colors) and Studio-generated images (for demo backgrounds, feature illustrations)
- REQ-STU-006: **Unified Notifications** — CRM in-app notification center shows Studio events (campaign published, content approved, performance milestone)

### 4.3 Planned Enhancements (Post-Integration)

- REQ-STU-007: **Email Template Builder** — HTML email templates for CRM email sequences, using Studio brand kit and AI generation
- REQ-STU-008: **Landing Page Builder** — Simple landing pages for Showcase demo embeds, campaign CTAs
- REQ-STU-009: **Video Content Generation** — Short-form video clips for social (using AI video generation when mature)
- REQ-STU-010: **A/B Testing** — Test multiple content variants, track performance, auto-optimize
- REQ-STU-011: **ROI Tracking** — Tie Studio content spend (credits) to CRM deal outcomes (revenue attribution)
- REQ-STU-012: **Multi-Brand Support** — Manage multiple brand kits for agencies serving multiple clients
- REQ-STU-013: **Content Calendar Cross-Publish** — Schedule one piece of content to publish across multiple platforms with platform-optimized variants

---

## 5. Rubl Showcase Requirements

### 5.1 Product Definition

Rubl Showcase allows companies to upload their product knowledge. An AI conducts interactive, conversational product demos for prospects — available 24/7, personalized to each prospect's role and needs, qualifying while demoing. Demo data flows into the CRM as enriched leads.

### 5.2 Company Side — Setup & Management

#### 5.2.1 Knowledge Ingestion

- REQ-SHO-001: **Document Upload** — Accept PDFs, Word docs, Markdown, plain text files containing product documentation, help articles, and feature descriptions
- REQ-SHO-002: **Screenshot Upload** — Accept product screenshots (PNG, JPG, WebP) with description tagging ("This shows the dashboard", "This shows the integrations page")
- REQ-SHO-003: **Video Clip Upload** — Accept short video clips (MP4, WebM, 15-120 seconds) showing product features. Auto-generate thumbnails and keyframe extraction.
- REQ-SHO-004: **Website Crawl** — Provide URL, AI crawls and ingests product pages, pricing page, FAQ, feature pages, help center
- REQ-SHO-005: **Structured Data Entry** — Forms for pricing tiers, feature comparison tables, FAQ Q&A pairs, competitor comparisons
- REQ-SHO-006: **Knowledge Processing Pipeline:**
  1. Chunk documents into semantic segments (500-1000 tokens each)
  2. Classify each chunk by type (feature, pricing, FAQ, case study, integration, objection handling)
  3. Generate vector embeddings (pgvector)
  4. Store in PostgreSQL with searchable metadata
  5. Link visual assets to knowledge entities (feature → screenshot that shows it)
- REQ-SHO-007: **Knowledge Refresh** — Detect stale knowledge (timestamp-based), prompt company to re-upload/re-crawl. One-click re-crawl for website sources.
- REQ-SHO-008: **Knowledge Review** — Company can browse all ingested knowledge, see how AI chunked it, edit/correct misclassifications, add/remove items

#### 5.2.2 Demo Configuration

- REQ-SHO-009: **Persona Definition** — Define prospect personas (e.g., "Engineering Manager", "CEO", "DevOps Engineer") with:
  - Key pain points for this persona
  - Recommended features to highlight
  - Custom talking points / success stories
  - Opening message variant
- REQ-SHO-010: **Qualification Criteria** — Define what makes a qualified lead:
  - Fields to qualify (team size, budget, timeline, current tool, use case)
  - How AI should ask about each field (natural conversation, not form interrogation)
  - Scoring weights per field
  - Scoring rules (e.g., budget > $50K = +30 points)
- REQ-SHO-011: **Handoff Rules** — Configure what happens when demo concludes:
  - If qualification score > threshold → suggest booking a meeting (calendar integration)
  - If not qualified → offer free trial link or send resources
  - If technical deep-dive needed → route to SE
  - Custom CTA options per outcome
- REQ-SHO-012: **AI Tone & Personality** — Choose from: Professional, Friendly, Technical. Or provide custom tone guidelines.
- REQ-SHO-013: **Branding** — Custom colors, logo, fonts for the demo experience (pull from Studio brand kit if available)
- REQ-SHO-014: **Competitor Handling** — Upload competitor comparison data. AI uses this to handle "how are you different from X?" questions accurately.

#### 5.2.3 Testing & Launch

- REQ-SHO-015: **Test Mode** — Company admins can run through a test demo session to validate AI behavior before going live
- REQ-SHO-016: **Demo Link** — Generate a shareable link (e.g., `showcase.rubl.app/acme-product`)
- REQ-SHO-017: **Embed Code** — Generate `<script>` tag for embedding a "Get AI Demo" button on company websites

### 5.3 Prospect Side — Demo Experience

#### 5.3.1 Entry Points

- REQ-SHO-018: **Direct Link** — Prospect visits the demo URL directly
- REQ-SHO-019: **Website Widget** — "Get AI Demo" button embedded on company website via `<script>` tag
- REQ-SHO-020: **Email Link** — Sales rep sends personalized demo link (can pre-load prospect name, company, context)
- REQ-SHO-021: **QR Code** — Generated QR code for conference booths and printed materials
- REQ-SHO-022: **Optional Info Capture** — Before demo starts, optionally ask for name and email (configurable: required, optional, or skip)

#### 5.3.2 Demo Session UI

- REQ-SHO-023: **Split Layout** — Visual display area (65-70% of screen) + conversation panel (30-35%)
- REQ-SHO-024: **Visual Display** — Shows product screenshots, video clips, or annotated images synced to the conversation
- REQ-SHO-025: **AI Annotations** — Floating callouts on visuals highlighting relevant areas ("This is where you set up integrations")
- REQ-SHO-026: **Conversation Panel** — Chat-style interface for text conversation with AI
- REQ-SHO-027: **Text Input** — Type messages to AI, receive streaming text responses
- REQ-SHO-028: **Suggested Questions** — 2-3 contextual question chips below the input ("How does pricing work?", "Show me the reporting features")
- REQ-SHO-029: **Mobile Responsive** — Works on mobile with stacked layout (visual on top, chat below)
- REQ-SHO-030: **Session Timer** — Subtle timer showing session duration

#### 5.3.3 Demo Conductor AI Behavior

- REQ-SHO-031: **Discovery First** — AI starts by understanding the prospect: role, company, challenge they're trying to solve
- REQ-SHO-032: **Persona Matching** — Based on discovery answers, match prospect to a defined persona and adapt the demo flow
- REQ-SHO-033: **Show, Don't Tell** — For every feature described, display a relevant visual (screenshot, video clip, annotation)
- REQ-SHO-034: **Adaptive Flow** — If prospect asks about something, pivot to show it. If they're uninterested, move on. Match their energy and technical level.
- REQ-SHO-035: **Natural Qualification** — Weave qualification questions into conversation organically ("How big is your team?" fits naturally after showing team features). Never fire off a list of questions.
- REQ-SHO-036: **Objection Handling** — Use uploaded objection handling data to address concerns. Be honest — if the product doesn't do something, say so.
- REQ-SHO-037: **Knowledge Grounding** — All responses grounded in uploaded knowledge base (RAG retrieval). Never fabricate features or capabilities.
- REQ-SHO-038: **Graceful Unknowns** — If AI doesn't know the answer: "That's a great question — let me connect you with our team for the specifics on that."
- REQ-SHO-039: **Clear Next Step** — End with a clear CTA: book a call, start a trial, or get resources. Based on qualification score.
- REQ-SHO-040: **Session Limits** — Configurable max session duration (default: 30 minutes). AI naturally moves toward conclusion.
- REQ-SHO-041: **Idle Handling** — If prospect goes silent for 30+ seconds, AI prompts with a question or suggestion
- REQ-SHO-042: **One Question Rule** — AI asks at most one question per message (no multi-question bombardment)

#### 5.3.4 Post-Demo

- REQ-SHO-043: **Session Summary** — AI generates a summary of the demo session: features shown, questions asked, objections raised, qualification data
- REQ-SHO-044: **Follow-Up Email** — Auto-send personalized email to prospect with: recap of what was discussed, relevant resources, next step CTA
- REQ-SHO-045: **CRM Data Push** — Push all demo data to CRM:
  - Auto-create CRM contact (name, email, company, role)
  - Auto-create CRM activity (demo session with summary, duration, features discussed)
  - Auto-create or update CRM deal (if qualification score warrants)
  - Qualification score and data attached to contact/deal
- REQ-SHO-046: **AE Notification** — If prospect qualifies, notify assigned AE:
  - "Hot lead: John Chen (Eng Manager @ TechCorp, 20-person team) completed an AI demo. Score: 87/100. Most interested in: GitHub integration. Concern: pricing."
  - Notification via CRM in-app + email
- REQ-SHO-047: **Meeting Booking** — If prospect wants to talk to a human, integrate with calendar booking (Cal.com, Calendly, or native)

### 5.4 Four Sophistication Levels

Each level builds on the previous. Ship Level 1 first, iterate upward.

| Level | Visual Experience | Complexity | Timeline |
|-------|------------------|------------|----------|
| **Level 1: AI + Pre-Recorded Content (MVP)** | AI conversation + pre-uploaded screenshots and video clips. AI selects relevant visuals based on conversation. | Low | 6-8 weeks |
| **Level 2: AI + Interactive Simulation** | Captured product screens with AI-driven navigation. Prospect can click through a simulation. | Medium | +4-6 weeks |
| **Level 3: AI + Live Sandbox** | AI controls a real product sandbox via Playwright browser automation. Prospect watches AI use the real product. | High | +6-8 weeks |
| **Level 4: AI + Voice + Live Sandbox** | Everything from Level 3, plus voice conversation (Deepgram STT + ElevenLabs TTS). | Very High | +4-6 weeks |

**Build plan:** Ship Level 1 for Showcase MVP. Level 2-4 are future phases.

### 5.5 Analytics Dashboard (Company Side)

- REQ-SHO-048: **Session Metrics** — Total sessions, completion rate, abandonment rate, average duration
- REQ-SHO-049: **Question Analytics** — Most-asked questions aggregated across all prospects (product intelligence goldmine)
- REQ-SHO-050: **Feature Interest Heatmap** — Which features get the most attention during demos
- REQ-SHO-051: **Conversion Funnel** — Demo started → completed → qualified → meeting booked → deal created
- REQ-SHO-052: **Knowledge Gap Detection** — Questions AI couldn't answer well (flagged for knowledge base improvement)
- REQ-SHO-053: **Session Replay** — Browse individual session transcripts, see what visuals were shown when
- REQ-SHO-054: **Qualification Distribution** — Histogram of qualification scores across all sessions
- REQ-SHO-055: **Source Attribution** — Track where demo sessions originate (website, email link, QR code, direct)

### 5.6 Embeddable Widget

- REQ-SHO-056: **Widget Script** — Single `<script>` tag that loads the widget on any website
- REQ-SHO-057: **Configurable Position** — Bottom-right, bottom-left, or custom position
- REQ-SHO-058: **Trigger Options** — Button click, auto-popup after X seconds, exit intent, scroll depth
- REQ-SHO-059: **Custom Branding** — Widget colors and text match company brand
- REQ-SHO-060: **Mobile Support** — Widget works on mobile browsers (full-screen overlay)
- REQ-SHO-061: **Privacy Compliance** — GDPR consent flow before starting demo session if required
- REQ-SHO-062: **Analytics Tracking** — Widget impressions, click-through rate, demo start rate

---

## 6. AI Agent System

### 6.1 Agent Architecture Overview

All AI agents live in the AI Agent Service (Node.js + Inngest). They share a common Claude API client, prompt management system, and cost tracking infrastructure.

```
┌──────────────────────────────────────────────────────────────────┐
│                      AI AGENT SERVICE                             │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │                    INNGEST ORCHESTRATOR                    │    │
│  │   Routes events to agents, manages retries, schedules     │    │
│  └──────────┬──────────┬──────────┬──────────┬──────────────┘    │
│             │          │          │          │                     │
│  ┌──────────▼──┐ ┌─────▼────┐ ┌──▼─────┐ ┌─▼──────────┐        │
│  │ CAPTURE     │ │ EXTRACT  │ │ ENRICH │ │ SUMMARIZE  │        │
│  │ AGENT       │ │ AGENT    │ │ AGENT  │ │ AGENT      │        │
│  │             │ │          │ │        │ │            │        │
│  │ Gmail API   │ │ Claude   │ │ Clear- │ │ Claude     │        │
│  │ Calendar API│ │ Haiku    │ │ bit    │ │ Sonnet     │        │
│  │ Webhook     │ │ NER      │ │ Apollo │ │ Email/Mtg  │        │
│  └─────────────┘ └──────────┘ └────────┘ └────────────┘        │
│                                                                   │
│  ┌──────────────┐ ┌─────────────┐ ┌──────────────────────┐      │
│  │ INTELLIGENCE │ │ BRIEFING    │ │ CONVERSATIONAL       │      │
│  │ AGENT        │ │ AGENT       │ │ AGENT                │      │
│  │              │ │             │ │                      │      │
│  │ Deal scoring │ │ Daily digest│ │ CRM chat queries     │      │
│  │ Forecasting  │ │ Meeting prep│ │ Tool-calling (15+)   │      │
│  │ Anomaly det. │ │ Cross-prod  │ │ (existing CRM chat)  │      │
│  └──────────────┘ └─────────────┘ └──────────────────────┘      │
│                                                                   │
│  ┌──────────────────┐ ┌──────────────────────┐                   │
│  │ DEMO CONDUCTOR   │ │ ACTION AGENT         │                   │
│  │ AGENT            │ │ (Phase 2)            │                   │
│  │                  │ │                      │                   │
│  │ Showcase demos   │ │ Draft emails         │                   │
│  │ RAG retrieval    │ │ Schedule meetings    │                   │
│  │ Visual selection │ │ Execute follow-ups   │                   │
│  │ Qualification    │ │ Autonomous actions   │                   │
│  └──────────────────┘ └──────────────────────┘                   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │                    SHARED INFRASTRUCTURE                   │    │
│  │  Claude Client | Model Selector | Prompt Templates         │    │
│  │  Cost Tracker  | Rate Limiter   | DB Clients (all 3 DBs)  │    │
│  └──────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────┘
```

### 6.2 Agent Specifications

#### Agent 1: Capture Agent

| Attribute | Value |
|-----------|-------|
| **Purpose** | Monitor Gmail and Calendar sources, emit raw interaction events |
| **Model** | None (API calls only, no LLM needed) |
| **Trigger** | Gmail push notification, Calendar webhook, polling fallback |
| **Input** | OAuth tokens, last sync cursor |
| **Output** | `email.received` or `meeting.ended` events with raw data |
| **Products** | CRM |
| **Latency** | <5s from email received to event emitted |

#### Agent 2: Extract Agent

| Attribute | Value |
|-----------|-------|
| **Purpose** | Classify emails as sales-related, extract entities (contacts, companies, deal signals, action items), detect sentiment |
| **Model** | Claude Haiku (speed-critical, high-volume) |
| **Trigger** | `email.received` event |
| **Input** | Raw email data (headers, body, thread context) |
| **Output** | `contact.created`, `deal.created`, `activity.logged` events with structured data |
| **Products** | CRM |
| **Latency** | <2s per email (classification + extraction) |
| **Accuracy targets** | Classification: >98%, Entity extraction: >95% precision / >90% recall |

#### Agent 3: Enrich Agent

| Attribute | Value |
|-----------|-------|
| **Purpose** | Enrich new contacts with external data, deduplicate against existing records |
| **Model** | None (API calls to Clearbit/Apollo/PDL) |
| **Trigger** | `contact.created` event |
| **Input** | Contact email address |
| **Output** | `contact.enriched` event with additional data fields |
| **Products** | CRM |
| **Latency** | <5s (depends on external API) |

#### Agent 4: Summarize Agent

| Attribute | Value |
|-----------|-------|
| **Purpose** | Generate summaries of emails and meetings, extract action items |
| **Model** | Claude Haiku for emails, Claude Sonnet for meetings (meeting summaries need higher quality) |
| **Trigger** | `email.classified` (for email summaries), `meeting.ended` (for meeting summaries) |
| **Input** | Email content or meeting context (attendees, calendar description, related email thread) |
| **Output** | Summary text, action items array, updated activity record |
| **Products** | CRM |
| **Latency** | <3s for emails, <10s for meetings |

#### Agent 5: Intelligence Agent

| Attribute | Value |
|-----------|-------|
| **Purpose** | Score deal health, detect risks and anomalies, generate predictions |
| **Model** | Claude Sonnet (complex reasoning) + algorithmic scoring |
| **Trigger** | `deal.stage_changed`, `activity.logged`, daily scheduled re-score |
| **Input** | Deal data, related activities, contact engagement history |
| **Output** | `deal.score_updated` event with health score, risks, predictions |
| **Products** | CRM (reads Studio campaign data and Showcase demo data for enrichment) |
| **Latency** | <10s per deal |

#### Agent 6: Briefing Agent

| Attribute | Value |
|-----------|-------|
| **Purpose** | Synthesize all data into actionable daily briefings and meeting prep notes |
| **Model** | Claude Sonnet (synthesis + writing quality) |
| **Trigger** | Daily cron at user's configured time, 30 min before meetings |
| **Input** | All deal intelligence, pending action items, calendar, Studio campaign metrics, Showcase demo sessions |
| **Output** | `briefing.generated` event with formatted briefing content |
| **Products** | CRM + Studio + Showcase (cross-product intelligence) |
| **Latency** | <15s per briefing |

#### Agent 7: Conversational Agent

| Attribute | Value |
|-----------|-------|
| **Purpose** | Handle natural language CRM queries via chat interface ("What's happening with the Acme deal?") |
| **Model** | Claude Sonnet (tool-calling + complex queries) |
| **Trigger** | User sends message in CRM chat |
| **Input** | User message, conversation history, CRM context (recent deals, tasks) |
| **Output** | Response text + optional tool call results (search contacts, update deal, create task, etc.) |
| **Products** | CRM (existing feature — 15+ tools already defined in Django) |
| **Latency** | <5s first token, streaming response |

**Note:** This agent currently runs inside the Django CRM backend. Long-term, it should migrate to the Agent Service for unified prompt management and cross-product queries. Short-term, it remains in Django with the Agent Service handling new agents.

#### Agent 8: Marketing Agent

| Attribute | Value |
|-----------|-------|
| **Purpose** | Generate images, plan campaigns, analyze performance, manage brand (Studio's AI agent) |
| **Model** | Gemini 2.5 Flash (text), Gemini 3 Pro Image (images) — via proxy API |
| **Trigger** | User sends message in Studio agent panel |
| **Input** | User message, brand kit, brand memories, campaign context, usage data |
| **Output** | Response text + tool call results (generate_image, create_campaign, etc.) |
| **Products** | Studio (existing feature — 15 tools already defined in Next.js) |
| **Latency** | Varies by tool (image generation: 10-30s, text: 2-5s) |

**Note:** This agent stays in Studio for now. Cross-product data (CRM contacts for campaigns) is fetched via the Agent Service API.

#### Agent 9: Demo Conductor Agent

| Attribute | Value |
|-----------|-------|
| **Purpose** | Conduct interactive product demos — manage conversation, select visuals, qualify prospects, handle objections |
| **Model** | Claude Sonnet (conversation quality is critical for demo experience) |
| **Trigger** | `demo.session_started`, `demo.session_message` |
| **Input** | Product knowledge (RAG retrieval), visual asset library, persona definitions, qualification criteria, conversation history |
| **Output** | Response text + visual selection + qualification score updates |
| **Products** | Showcase |
| **Latency** | <3s for first token (streaming response), visual selection in parallel |

#### Agent 10: Action Agent (Phase 2)

| Attribute | Value |
|-----------|-------|
| **Purpose** | Execute autonomous actions — draft emails, schedule meetings, send follow-ups |
| **Model** | Claude Sonnet |
| **Trigger** | Intelligence Agent recommendations, user-approved actions |
| **Input** | Recommended action + context (contact, deal, template) |
| **Output** | Drafted email, scheduled meeting, completed task |
| **Products** | CRM |
| **Note** | Requires trust escalation model — starts with full human approval, graduates to autonomous for routine actions |

### 6.3 Model Selection Strategy

| Task Type | Model | Rationale |
|-----------|-------|-----------|
| High-volume classification | Claude Haiku 4.5 | Speed + cost optimization; <500ms target |
| Entity extraction | Claude Haiku 4.5 | Speed for real-time processing; acceptable quality |
| Summarization (email) | Claude Haiku 4.5 | Good enough quality, high volume |
| Summarization (meeting) | Claude Sonnet 4.6 | Higher quality needed for synthesis |
| Deal analysis / scoring | Claude Sonnet 4.6 | Complex reasoning required |
| Briefing generation | Claude Sonnet 4.6 | Writing quality matters for user trust |
| Conversational queries | Claude Sonnet 4.6 | Tool-calling + nuanced responses |
| Demo conversation | Claude Sonnet 4.6 | Conversation quality is the product differentiator |
| Image generation | Gemini 3 Pro Image | Current Studio model, specialized for images |
| Marketing text | Gemini 2.5 Flash | Current Studio model, proven prompts |

**Cost target:** < $20/user/month in AI API costs at typical usage (200 emails/week, 5 meetings/week, 1 briefing/day, 10 chat queries/day)

### 6.4 Prompt Management

- All prompts stored as version-controlled Markdown files in `/prompts/` directory
- Prompt template variables: `{user_name}`, `{deal_context}`, `{recent_activities}`, `{brand_kit}`, etc.
- System prompt dynamically assembled at runtime with injected context
- A/B testing capability — run prompt variants, measure output quality
- Evaluation framework — test prompts against golden datasets (100+ labeled examples per agent)
- Human feedback loop — user corrections (thumbs down, stage correction, summary edit) stored as training signal

### 6.5 AI Failure Handling

| Failure Mode | Detection | Mitigation |
|-------------|-----------|------------|
| Claude API down/slow | Health check + timeout | Queue events in Redis, process when back. Degrade gracefully (show raw email instead of summary). |
| Extraction hallucination | Confidence score < 70% | Flag for human review. "AI suggested" badge on auto-created records. Always link to source email. |
| Email misclassification | User correction | Log correction. Periodic re-scan of "non-sales" emails. User can manually trigger re-processing. |
| Deal stage wrong | User one-click correction | Store correction as training data. Show confidence percentage. |
| Rate limits hit | 429 response code | Priority queue (real-time > batch). Exponential backoff. Fall back to faster/cheaper model. |
| Context window exceeded | Token count check | Truncate oldest context. Summarize long threads before injection. |

---

## 7. Data Architecture

### 7.1 Database Strategy

Three PostgreSQL databases (consistent with current Docker Compose):

| Database | Managed By | Contents |
|----------|-----------|----------|
| `rubl_crm` | Django (Django ORM) | Users, contacts, deals, activities, integrations, chat, teams |
| `rubl_studio` | Prisma (Next.js) | Projects, generations, brand kits, campaigns, social accounts, agent conversations |
| `rubl_showcase` | Prisma (Next.js) | Knowledge bases, demo sessions, prospect profiles, widget configs |

All databases have the **pgvector** extension enabled for semantic search.

The **AI Agent Service** has read connections to all three databases and write connections to `rubl_crm` (for creating contacts, activities, deals from extraction/demo results).

### 7.2 CRM Database — New Tables Required

The existing CRM database has models for: `User`, `CachedContact`, `CachedDeal`, `CachedTask`, `CachedActivity`, `CRMConnection`, `GmailConnection`, `Conversation`, `Message`, `PendingEmail`, `NativePipelineStage`.

**New tables needed for auto-capture and intelligence:**

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `email_sync_state` | Track Gmail sync cursor per user | user_id, last_history_id, last_synced_at, webhook_expiry, status |
| `calendar_sync_state` | Track Calendar sync cursor per user | user_id, sync_token, last_synced_at, status |
| `ai_extractions` | Audit trail of all AI processing | activity_id, model_used, extraction_type, input_tokens, output_tokens, result (JSON), confidence, processing_time_ms |
| `deal_signals` | AI-detected signals per deal (history) | deal_id, signal_type, description, confidence, source_activity_id, detected_at |
| `briefings` | Generated briefings with delivery tracking | user_id, type (daily/meeting_prep/alert), content, deals_referenced, delivered_via, read_at |
| `enrichment_cache` | Cached enrichment API responses | email_hash, provider, response_data, fetched_at, expires_at |
| `contact_relationships` | Relationship graph between contacts | from_contact_id, to_contact_id, relationship_type, strength_score |

**Existing tables to modify:**

| Table | Changes |
|-------|---------|
| `CachedContact` | Add: `data_quality_score`, `enrichment_data` (JSONB), `last_interaction_at`, `source` (auto_captured/manual/enriched) |
| `CachedDeal` | Add: `health_score`, `win_probability`, `ai_stage_confidence`, `signals` (JSONB) |
| `CachedActivity` | Add: `ai_summary`, `sentiment`, `sentiment_score`, `action_items` (JSON), `is_auto_captured` |
| `User` | Add: `google_calendar_token`, `google_calendar_refresh_token`, `organization_id` |
| `GmailConnection` | Add: `read_enabled` (bool), `push_notification_expiry`, `last_history_id` |

### 7.3 Showcase Database — New Schema

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `knowledge_bases` | One per company/product being demoed | company_name, product_name, settings (JSON), status, created_by |
| `knowledge_documents` | Uploaded source documents | knowledge_base_id, type (doc/screenshot/video/url), title, description, file_url, processing_status |
| `knowledge_chunks` | Processed text chunks with embeddings | document_id, content, chunk_type (feature/pricing/faq/etc), embedding (vector), metadata (JSON) |
| `visual_assets` | Screenshots and video clips for demos | knowledge_base_id, type (screenshot/video), title, description, url, feature_tags[], duration_seconds, display_order |
| `demo_personas` | Prospect persona definitions | knowledge_base_id, name, description, pain_points[], recommended_features[], talking_points, opening_message |
| `qualification_criteria` | Lead qualification rules | knowledge_base_id, field_name, question_text, weight, scoring_rules (JSON) |
| `demo_sessions` | Every prospect demo session | knowledge_base_id, prospect_name, prospect_email, prospect_company, prospect_role, status, qualification_score, qualification_data (JSON), features_shown[], questions_asked[], duration_seconds, outcome, ai_summary, source |
| `demo_messages` | Conversation messages per session | session_id, role (ai/prospect), content, visual_shown_id, intent, sentiment, metadata (JSON) |
| `widget_configs` | Embeddable widget configuration | knowledge_base_id, position, trigger_type, trigger_delay, branding (JSON), privacy_consent_required |
| `demo_analytics` | Aggregated daily analytics | knowledge_base_id, date, sessions_started, sessions_completed, avg_duration, avg_score, meetings_booked, top_questions (JSON), top_features (JSON) |

### 7.4 Shared User Identity

| Product | User Record | Identity Source |
|---------|-------------|-----------------|
| CRM | `users_user` (Django, UUID PK) | Source of truth — email/password or Google OAuth |
| Studio | `User` (Prisma, String PK = CRM UUID) | Auto-provisioned from CRM JWT |
| Showcase (admin) | Uses CRM JWT directly | Authenticated via CRM |
| Showcase (prospect) | `demo_sessions.prospect_email` | Anonymous or email-identified, no CRM account |
| Agent Service | Internal service token | Not user-facing, uses CRM user IDs for queries |

### 7.5 Vector Search (pgvector)

| Database | Use Case | What's Embedded |
|----------|----------|-----------------|
| `rubl_showcase` | RAG for Demo Conductor | Product knowledge chunks (primary use case) |
| `rubl_crm` | Semantic search for Conversational Agent | Contact names/companies, activity summaries, deal descriptions (future) |
| `rubl_studio` | Asset search for Marketing Agent | Brand memory entries, template descriptions (future) |

---

## 8. Integration Architecture

### 8.1 Gmail Integration (Enhanced)

**Current state:** OAuth for sending only (scope: `gmail.send`). `GmailConnection` model stores tokens.

**Required enhancements:**

| Capability | Status | Scope Required |
|-----------|--------|----------------|
| Send emails | Complete | `gmail.send` |
| Read emails | **Needed** | `gmail.readonly` |
| Push notifications | **Needed** | `gmail.readonly` + webhook registration |

**Email Sync Architecture:**

```
Gmail Push Notification (webhook)
        │
        ▼
CRM Backend (Django webhook endpoint)
        │
        ├── Validate notification
        ├── Fetch new messages via History API
        ├── Parse email (headers, body, MIME)
        │
        ▼
Emit "email.received" event → Inngest
        │
        ▼
Agent Service: Extract Agent pipeline
        │
        ├── Classify (sales-related?)
        ├── Extract entities
        ├── Detect deal signals
        ├── Generate summary
        │
        ▼
Write results back to CRM DB
(contacts, deals, activities)
```

**Gmail API Compliance:**
- Must pass Google API Services User Data Policy verification for `gmail.readonly` scope
- Sensitive scope — requires OAuth consent screen review by Google
- Data handling: emails processed by AI are not stored in raw form beyond extraction; summaries stored, raw content encrypted
- User must explicitly grant permission; revocation supported via settings page

### 8.2 Google Calendar Integration (New)

**Architecture:**

```
Calendar Push Notification (webhook)
        │
        ▼
CRM Backend (Django webhook endpoint)
        │
        ├── Fetch changed events
        ├── Extract attendees
        ├── Cross-reference contacts
        │
        ▼
30 min before meeting:
  └── Emit "meeting.prep_needed" → Agent Service → Briefing Agent

After meeting end time:
  └── Emit "meeting.ended" → Agent Service → Summarize Agent
```

**Scopes needed:** `calendar.readonly` (read events), `calendar.events` (for Showcase calendar booking)

### 8.3 HubSpot Integration (Existing — Enhance)

**Current state:** Full OAuth, bidirectional sync, 50+ API methods in `hubspot/client.py`.

**Enhancements needed:**
- Webhook subscriptions for real-time change notifications (instead of polling)
- Push AI-captured data back to HubSpot (contacts, activities, deal updates from auto-capture)
- Custom property mapping — let users configure which Rubl fields map to which HubSpot properties

### 8.4 Enrichment API Integration (New)

**Architecture:**
- Primary: Clearbit Enrichment API (or equivalent)
- Fallback: Apollo.io People API
- Backup: People Data Labs
- Cache all responses for 30 days (enrichment_cache table)
- Rate limiting: respect provider quotas (typically 500-1000 requests/day on free/starter plans)
- Trigger: `contact.created` event → Enrich Agent

**Data retrieved:**
- Person: full name, title, company, LinkedIn URL, phone, location
- Company: name, domain, size range, industry, funding, tech stack, headquarters

### 8.5 Calendar Booking Integration (Showcase)

For Showcase meeting booking when prospect wants to talk to a human:
- Option A: Cal.com API (open source, self-hostable)
- Option B: Calendly API
- Option C: Native calendar event creation (using company's Google Calendar)
- Booking creates CRM activity + sends confirmation to AE + prospect

### 8.6 Social Platform Integrations (Studio — Existing)

Already implemented in Studio for Meta (Facebook/Instagram), LinkedIn, X (Twitter):
- OAuth token management (`SocialAccount` model)
- Publishing via platform APIs
- Performance metrics retrieval
- Future: match social engagement to CRM contacts for attribution

---

## 9. Authentication & Authorization

### 9.1 Current Auth Architecture

```
CRM Backend (Django + SimpleJWT)
    │
    │ Issues JWT with user_id claim
    │
    ├──────────────────┐
    │                  │
    ▼                  ▼
CRM Frontend       Studio (Next.js)
(stores in         (receives via /auth/callback)
localStorage)      (stores as studio_token cookie)
                   (auto-provisions User record)
```

### 9.2 Enhanced Auth Architecture

```
CRM Backend (Django + SimpleJWT)
    │
    │ Issues JWT with user_id + org_id claims
    │
    ├──────────────────┬───────────────────┐
    │                  │                   │
    ▼                  ▼                   ▼
CRM Frontend       Studio (Next.js)    Showcase Admin
(localStorage)     (cookie)            (cookie)
                                          │
                                    ┌─────┘
                                    │
AI Agent Service ◄─── Internal service token (not user JWT)
                                    │
                                    │
Showcase Prospect ◄── No auth required (anonymous or email-captured)
```

### 9.3 Auth Requirements

- REQ-AUTH-001: **Google OAuth Sign-Up** — One-click account creation from Google profile. This also grants Gmail + Calendar access in a single consent flow.
- REQ-AUTH-002: **Unified JWT Claims** — JWT payload includes: `user_id`, `org_id`, `role`, `email`, `name`
- REQ-AUTH-003: **Studio Auth** — Continues using CRM JWT, auto-provisions user (no changes needed)
- REQ-AUTH-004: **Showcase Admin Auth** — Uses CRM JWT for company admin access (manage knowledge bases, view analytics)
- REQ-AUTH-005: **Showcase Prospect Auth** — No authentication required to take a demo. Optional email capture (configurable by company admin).
- REQ-AUTH-006: **Agent Service Auth** — Internal service token (shared secret between services). Not user-facing. Agent Service uses CRM user IDs for data queries.
- REQ-AUTH-007: **Token Refresh** — Access tokens expire in 1 hour. Refresh tokens expire in 30 days. Automatic refresh on 401.

### 9.4 Organization & Team Model

- REQ-AUTH-008: **Organization** — Top-level container. Created on first user signup. All data scoped to organization.
- REQ-AUTH-009: **Roles:**
  - Owner: full control, billing, delete org
  - Admin: manage members, integrations, settings
  - Manager: view all deals/contacts, team performance
  - Member: view own deals/contacts, personal briefings
- REQ-AUTH-010: **Invitations** — Admins can invite members by email. Invited users skip onboarding (inherit org settings).
- REQ-AUTH-011: **Data Isolation** — All CRM data queries scoped to organization. No cross-org data leakage.
- REQ-AUTH-012: **Studio Teams** — Studio already has `Team` and `TeamMember` models. Sync with CRM organization model.

---

## 10. Infrastructure & Deployment

### 10.1 Current Infrastructure

From `docker-compose.yml`:

| Service | Image/Build | Port (Host) | Port (Container) |
|---------|-------------|-------------|-------------------|
| PostgreSQL 16 | postgres:16 | 4001 | 5432 |
| Redis 7 | redis:7 | 4002 | 6379 |
| CRM Backend (Django) | ./ai-crm/backend | 4003 | 8000 |
| CRM Frontend (React) | ./ai-crm/frontend | 4004 | 5173 |
| MinIO S3 | minio/minio | 4005 (API), 4006 (Console) | 9000, 9001 |
| Studio (Next.js) | ./make-img | 4000 | 3000 |
| STT Service | ./ai-crm/stt-service | 8001 | 8001 |

Shared via `init-databases.sql`: creates `rubl_crm` and `rubl_studio` databases.

### 10.2 New Services Required

| Service | Stack | Port | Purpose |
|---------|-------|------|---------|
| **AI Agent Service** | Node.js + TypeScript + Inngest | 4007 | Shared AI intelligence layer |
| **Showcase** | Next.js | 4008 | AI demo platform (basePath: `/showcase`) |
| **Inngest Dev Server** | inngest-cli | 4009 | Local event orchestration (dev only) |

Database init script must add: `rubl_showcase` database with pgvector extension.

### 10.3 Nginx Routing (Updated)

```
server {
    listen 80;

    # CRM Frontend (React/Vite)
    location / {
        proxy_pass http://crm-frontend:5173;
    }

    # CRM Backend API (Django)
    location /api/ {
        proxy_pass http://crm-backend:8000;
    }

    # Studio (Next.js)
    location /studio/ {
        proxy_pass http://studio:3000;
    }

    # Showcase (Next.js)
    location /showcase/ {
        proxy_pass http://showcase:3000;
    }

    # AI Agent Service
    location /agents/ {
        proxy_pass http://agent-service:4007;
    }

    # MinIO S3
    location /s3/ {
        proxy_pass http://minio:9000;
    }

    # WebSocket support for Showcase real-time demos
    location /showcase/ws/ {
        proxy_pass http://showcase:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

### 10.4 Production Deployment Strategy

**Phase 1 (MVP):** Single-server Docker Compose deployment
- VPS: Hetzner or DigitalOcean (8 CPU, 32GB RAM, sufficient for <500 users)
- All services on one server
- Managed PostgreSQL (Neon or Supabase) as an option for reliability
- SSL via Caddy or Traefik auto-TLS
- Estimated cost: $100-300/month infrastructure

**Phase 2 (Scale):** Container orchestration
- Railway, Fly.io, or Render for container hosting
- Managed PostgreSQL (Neon/Supabase)
- Managed Redis (Upstash)
- S3 (AWS S3 or Cloudflare R2, replacing MinIO)
- CDN for static assets
- Estimated cost: $300-800/month at 1,000 users

**Phase 3 (Enterprise):** Kubernetes
- Only if >5,000 users or enterprise compliance requirements
- AWS EKS or GCP GKE
- Horizontal pod autoscaling per service

### 10.5 Monitoring & Observability

| Category | Tool | Purpose |
|----------|------|---------|
| Error tracking | Sentry | All services — exception capture, stack traces |
| Product analytics | PostHog | User behavior, feature adoption, funnels |
| AI cost tracking | Custom dashboard | Tokens used, cost per user per day, cost per agent |
| Uptime monitoring | UptimeRobot or Checkly | Health check endpoints per service |
| Logging | Structured JSON → stdout | Docker Compose collects logs; Loki for aggregation in production |
| Performance | PostHog + custom | API response times, AI latency p50/p95/p99 |
| Alerting | Sentry + custom webhooks | Critical errors, AI cost spikes, sync failures |

### 10.6 Security Requirements

- REQ-SEC-001: All OAuth tokens encrypted at rest in the database
- REQ-SEC-002: HTTPS everywhere (TLS 1.2+)
- REQ-SEC-003: CSP headers on all frontend responses
- REQ-SEC-004: Rate limiting per user per endpoint (prevent abuse)
- REQ-SEC-005: Input sanitization on all user-facing inputs (prevent XSS, SQL injection)
- REQ-SEC-006: Email content processed by AI is not stored in raw form beyond necessary processing. Summaries are stored. Raw content encrypted if retained.
- REQ-SEC-007: Showcase prospect data handled per GDPR — consent before collection, deletion on request
- REQ-SEC-008: API keys and secrets managed via environment variables (never committed)
- REQ-SEC-009: Service-to-service communication authenticated via internal tokens
- REQ-SEC-010: SOC 2 Type 1 compliance roadmap for enterprise sales (6-month target)

---

## 11. Build Sequence

### Phase 0: Foundation (Weeks 1-3)

**Goal:** Set up the AI Agent Service infrastructure and prepare for auto-capture.

| Task | Details |
|------|---------|
| Initialize AI Agent Service | Node.js + TypeScript + Inngest skeleton. Express/Fastify API server. Claude SDK integration. |
| Add pgvector extension | Enable pgvector on PostgreSQL for all databases |
| Set up Inngest | Dev server container, client configuration, first test event |
| Google OAuth for CRM | Add Google sign-up to Django CRM (single click, grants Gmail + Calendar) |
| Docker Compose updates | Add Agent Service, Inngest dev server containers. Update init-databases.sql for rubl_showcase. |
| Cross-service communication | Define API contracts between CRM Backend and Agent Service. Internal auth tokens. |

### Phase 1: Auto-Capture CRM (Weeks 4-10)

**Goal:** Email and calendar auto-capture working end-to-end. The CRM builds itself from email.

| Week | Tasks |
|------|-------|
| 4-5 | Gmail read integration: push notifications + history sync. Email parsing (MIME). Store raw emails. Poll fallback. |
| 5-6 | Extract Agent: email classification (Haiku), entity extraction, deal signal detection, summarization. Inngest pipeline: email.received → classify → extract → store. |
| 7-8 | Auto-contact creation with dedup. Auto-activity logging. Auto-deal detection. Deal stage inference. Activity timeline UI update (show AI-captured activities). |
| 9-10 | Google Calendar sync: event sync, attendee extraction, meeting detection. 5-minute onboarding flow: Google OAuth → auto-scan → see pipeline. |

**Milestone:** User connects Gmail, waits 3 minutes, sees auto-populated contacts, deals, and activity timeline.

### Phase 2: Intelligence Layer (Weeks 11-16)

**Goal:** Daily briefings, deal scoring, and meeting prep. The CRM tells reps what to do.

| Week | Tasks |
|------|-------|
| 11-12 | Daily briefing generation (Briefing Agent). In-app briefing view (CRM home page). Email digest delivery. |
| 13-14 | Deal health scoring algorithm. Stalled deal detection. At-risk alerts. Follow-up reminder detection. |
| 15-16 | Meeting prep notes (30 min before meetings). Next-best-action suggestions. Manager pipeline dashboard with forecasting. |

**Milestone:** Rep opens CRM each morning, sees actionable briefing with specific deal recommendations. Before each meeting, gets auto-generated prep notes.

### Phase 3: Showcase MVP (Weeks 12-20, parallel with Phase 2)

**Goal:** Companies can set up an AI demo in 15 minutes. Prospects get conversational AI demos.

| Week | Tasks |
|------|-------|
| 12-13 | Initialize Showcase Next.js project. Database schema + Prisma setup. Knowledge ingestion pipeline (document upload, chunking, embedding). |
| 14-15 | Demo Conductor Agent (Level 1: AI + pre-recorded content). Visual asset management (screenshot upload + tagging). Basic demo session UI (conversation + visual display). |
| 16-17 | Qualification scoring engine. Persona definition. Demo configuration (tone, handoff rules). Post-demo summary generation. |
| 18-19 | CRM integration: auto-create contacts and activities from demo sessions. AE notification on qualified prospects. Analytics dashboard (session metrics, question analytics). |
| 20 | Embeddable widget. Follow-up email automation. Testing, polish, edge cases. |

**Milestone:** Company uploads docs + screenshots, runs a test demo, shares the link. Prospects have a 10-minute conversational demo, get follow-up email. Data appears in CRM.

### Phase 4: Studio Integration (Weeks 18-22)

**Goal:** Connect Studio to CRM and Showcase for the full flywheel.

| Week | Tasks |
|------|-------|
| 18-19 | CRM contact segments available in Studio for campaign targeting (via Agent Service API). |
| 20-21 | Campaign-to-deal attribution. Briefing integration (Studio metrics in CRM briefings). |
| 22 | Brand kit sync (CRM domain → Studio brand auto-populate). Showcase pulls Studio brand assets. |

**Milestone:** CRM briefing says "Your LinkedIn campaign got 3 leads, and 2 prospects demoed via Showcase yesterday." Studio campaigns target CRM segments.

### Phase 5: Advanced CRM (Weeks 22-30)

**Goal:** Enrichment, AI-drafted emails, teams, and deeper intelligence.

| Week | Tasks |
|------|-------|
| 22-24 | Contact enrichment pipeline (Clearbit/Apollo integration). Data quality scoring. Deduplication improvements. |
| 25-27 | AI-drafted emails with approval workflow. Configurable autonomy levels. Email personalization from CRM context. |
| 28-30 | Team/organization model. Role-based access. Manager dashboard. Team invitation flow. Billing integration (Stripe). |

**Milestone:** Contacts auto-enriched with company data. AI drafts follow-up emails after meetings. Multiple reps on one team with shared pipeline.

### Phase 6: Showcase Level 2 + Polish (Weeks 28-36)

**Goal:** Advanced Showcase features and platform-wide polish.

| Week | Tasks |
|------|-------|
| 28-30 | Showcase Level 2: interactive simulation mode (captured screens with AI navigation). |
| 31-32 | Calendar booking integration for Showcase handoff. Multi-language demo support. |
| 33-34 | Signal-based forecasting (advanced). Win/loss pattern analysis. Competitive intelligence tracking. |
| 35-36 | Security hardening. SOC 2 prep. Performance optimization. Documentation. |

---

## 12. Success Metrics

### 12.1 CRM Metrics

| Metric | Target | How to Measure |
|--------|--------|----------------|
| Time saved per rep per day | 2+ hours | Survey + activity comparison (auto-captured vs. manual in control group) |
| CRM daily active usage rate | 80%+ | PostHog: daily unique users / total users |
| Auto-capture data accuracy | 95%+ for contacts, 80%+ for deal stage | Sample audit: compare AI extractions to human review on 100 emails/week |
| 5-minute onboarding completion | 90%+ | PostHog funnel: signup → Gmail connect → first pipeline view |
| Daily briefing open rate | 70%+ | Track email open + in-app view |
| Briefing action rate | 30%+ | Track click-through on briefing recommendations |
| Deal health score accuracy | 75%+ correlation with actual outcome | Retrospective: compare predicted win probability to actual win/loss |
| Auto-contact dedup accuracy | 95%+ | Measure false duplicate rate + missed duplicates |

### 12.2 Studio Metrics

| Metric | Target | How to Measure |
|--------|--------|----------------|
| Content pieces generated per user/month | 20+ | Database count |
| Campaign creation frequency | 2+ per month per active user | Database count |
| Time from brief to published content | < 30 minutes | Timestamp: campaign created → content published |
| Campaign-to-deal attribution rate | Measurable for 20%+ of deals | CRM activity matching |
| Credit utilization rate | 70%+ of allocated credits used | Usage records vs. subscription credits |

### 12.3 Showcase Metrics

| Metric | Target | How to Measure |
|--------|--------|----------------|
| Demo completion rate | 60%+ | Sessions completed / sessions started |
| Average demo duration | 5-15 minutes | Session duration tracking |
| Prospect qualification accuracy | 80%+ agreement with human AE | Compare AI score to AE assessment post-meeting |
| Demo-to-meeting conversion rate | 15%+ | Meetings booked / demos completed |
| AI knowledge gap rate | < 10% escalation | Questions flagged as "can't answer" / total questions |
| Company setup time | < 15 minutes | Time from signup to first test demo |
| Knowledge base freshness | < 30 days since last update | Timestamp tracking |

### 12.4 Platform-Wide Metrics

| Metric | Target | How to Measure |
|--------|--------|----------------|
| Cross-product adoption | 40%+ of users use 2+ products | User activity across CRM, Studio, Showcase |
| Net Revenue Retention | 110%+ | ARR expansion / churn |
| AI cost per user per month | < $20 | Claude API + Gemini API costs / active users |
| API response time (CRUD) | p95 < 500ms | Server-side timing |
| API response time (AI) | p95 < 10s | Agent Service timing |
| System uptime | 99.5%+ | Health check monitoring |
| Customer NPS | 40+ | Quarterly survey |

### 12.5 Business Metrics (First 12 Months)

| Milestone | Target | Timeline |
|-----------|--------|----------|
| Working MVP (auto-capture CRM) | Deployable, tested | Month 3 |
| 10 pilot users | Free, feedback-driven | Month 4 |
| Showcase MVP live | Level 1 working | Month 5 |
| First paying customers | 5-10 customers | Month 6 |
| Product-market fit signal | 40%+ "very disappointed" on Sean Ellis test | Month 8 |
| 50 paying customers | $500 avg MRR | Month 10 |
| $100K ARR | Sustainable growth | Month 12 |

---

## Appendix A: Pricing Strategy (Draft)

| Tier | Price | Includes | Target |
|------|-------|----------|--------|
| **Starter** | $79/user/month | CRM auto-capture, daily briefings, 5 Studio credits/month, basic Showcase (50 demos/month) | Solo founders, 1-5 person teams |
| **Growth** | $149/user/month | Everything in Starter + enrichment, AI-drafted emails, 20 Studio credits/month, Showcase (200 demos/month), team features | Growing sales teams (5-20 reps) |
| **Business** | $249/user/month | Everything in Growth + advanced forecasting, unlimited Studio credits, Showcase (1,000 demos/month), custom branding, API access | Mid-market (20-50 reps) |
| **Enterprise** | Custom | Everything + SSO, SOC 2, SLA, dedicated support, Showcase Level 2+, custom integrations | Enterprise sales orgs |

**Competitive positioning:**
- Salesforce: $25-300/user/month (but "real" functionality costs $150+, plus implementation)
- HubSpot: Free-$150/user/month (essential features paywalled at $90+)
- Rubl at $79-249: more value at every tier, zero implementation cost, 5-minute onboarding

---

## Appendix B: Competitive Differentiation Summary

| Capability | Salesforce | HubSpot | Attio/Folk | Rubl |
|-----------|-----------|---------|------------|------|
| Zero manual data entry | No | No | Partial | **Yes — full auto-capture** |
| AI daily briefings | No (addon) | No | No | **Yes — cross-product** |
| AI marketing agent | No (separate product) | Limited | No | **Yes — Studio** |
| AI product demos | No | No | No | **Yes — Showcase** |
| 5-minute onboarding | No (3-12 months) | ~1 hour | ~30 min | **Yes — 5 minutes** |
| Rep-first design | No (manager-first) | Mixed | Partial | **Yes — rep gets AI chief of staff** |
| Integrated demo platform | No | No | No | **Yes — only platform with this** |
| Signal-based forecasting | Addon ($$$) | Enterprise only | No | **Yes — included** |

---

## Appendix C: Risk Register

| Risk | Severity | Probability | Mitigation |
|------|----------|-------------|------------|
| Gmail API restricted scope approval takes months | HIGH | MEDIUM | Apply early. Start with basic scope. Prepare compliance documentation. |
| AI extraction accuracy insufficient (<80%) | HIGH | LOW | Extensive prompt testing. Human review fallback. Confidence thresholds. |
| Users don't trust AI-created records | HIGH | MEDIUM | "AI suggested" badges. Easy one-click correction. Transparency about what AI did. |
| Claude API costs exceed budget | MEDIUM | LOW | Haiku for high-volume tasks. Caching common patterns. Current unit economics show 97%+ margin. |
| Showcase demos feel robotic/uncanny | MEDIUM | MEDIUM | Invest in conversation design. Test obsessively. Offer text + voice. Let prospects control pace. |
| Companies don't trust AI to demo their product | MEDIUM | MEDIUM | Position as "first-touch filter, not replacement." Show conversion data. Start with "AI assistant" framing. |
| Django + Node.js polyglot creates maintenance burden | MEDIUM | MEDIUM | Clear service boundaries. Agent Service owns all new AI work. Django stays stable for CRUD. |
| Feature scope creep delays MVP | HIGH | HIGH | Strict phasing. Tier 1 only for MVP. No Tier 2 features until Tier 1 is proven. |
| Competitor copies conversational demo feature | LOW | MEDIUM | Existing demo tools (Navattic, Walnut) are architecturally different. Speed + CRM integration is the moat. |

---

## Appendix D: Key File References

These are the critical files in the existing codebase that will be modified or extended:

**CRM Backend (Django):**
- `backend/apps/crm/models.py` — Data models (need new tables for sync state, extractions, signals, briefings)
- `backend/apps/integrations/models.py` — Integration connections (GmailConnection needs read fields)
- `backend/apps/integrations/gmail/client.py` — Gmail API client (needs read + push notification methods)
- `backend/apps/chat/ai/engine.py` — AI orchestration (long-term: migrate to Agent Service)
- `backend/apps/chat/ai/tools.py` — Tool definitions (reference for Agent Service conversational agent)
- `backend/apps/users/models.py` — User model (needs calendar tokens, org_id)

**Studio (Next.js):**
- `make-img/prisma/schema.prisma` — Data model (pattern for Showcase Prisma schema)
- `make-img/src/lib/auth.ts` — JWT verification (pattern for Showcase auth)
- `make-img/src/lib/agent-tools.ts` — Agent tool registry (reference for Agent Service patterns)
- `make-img/src/lib/agent-context-builder.ts` — Dynamic prompt assembly (reference)

**Infrastructure:**
- `docker-compose.yml` — Add Agent Service, Showcase, Inngest containers
- `docker-compose.prod.yml` — Production orchestration updates
- `nginx/default.conf` — Add Showcase and Agent Service routes
- `init-databases.sql` — Add rubl_showcase database
- `.env` — Add Agent Service config, Inngest key, enrichment API keys

---

*End of Requirements Document*
