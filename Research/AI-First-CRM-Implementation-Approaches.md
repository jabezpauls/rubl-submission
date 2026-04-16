# AI-First CRM: Implementation Approaches & Architecture Analysis

> **Date:** March 2026
> **Purpose:** Exhaustive analysis of every viable implementation strategy — from monolith to multi-agent orchestration — to determine the optimal architecture for an AI-first CRM that auto-captures sales interactions and delivers daily intelligence.

---

## Table of Contents

1. [Architecture Approaches Overview](#1-architecture-approaches-overview)
2. [Approach 1: Modular Monolith](#2-approach-1-modular-monolith)
3. [Approach 2: Multi-Agent Orchestrated System](#3-approach-2-multi-agent-orchestrated-system)
4. [Approach 3: Event-Driven Microservices](#4-approach-3-event-driven-microservices)
5. [Approach 4: Graph-Centric Relationship Engine](#5-approach-4-graph-centric-relationship-engine)
6. [Approach 5: Stream Processing Pipeline](#6-approach-5-stream-processing-pipeline)
7. [Approach 6: Plugin/Extension Architecture](#7-approach-6-pluginextension-architecture)
8. [Approach 7: Serverless Event Mesh](#8-approach-7-serverless-event-mesh)
9. [Approach 8: Hybrid — Modular Monolith + Multi-Agent (Recommended)](#9-approach-8-hybrid-recommended)
10. [AI Agent Architecture Deep Dive](#10-ai-agent-architecture-deep-dive)
11. [Data Architecture Options](#11-data-architecture-options)
12. [Integration Architecture](#12-integration-architecture)
13. [Deployment & Infrastructure Strategies](#13-deployment--infrastructure-strategies)
14. [Build Sequence & Phasing](#14-build-sequence--phasing)
15. [Comparison Matrix](#15-comparison-matrix)
16. [Final Recommendation](#16-final-recommendation)

---

## 1. Architecture Approaches Overview

Every approach must satisfy the three non-negotiables:
- **Zero manual data entry** — ambient capture from email, calendar, calls
- **Value to rep first** — daily briefings, deal intelligence, coaching
- **5-minute time to value** — sign up, connect Gmail, see your pipeline

```
                        COMPLEXITY
                            ↑
                            |
     Multi-Agent            |          Event-Driven
     Orchestrated    ●      |      ●   Microservices
                            |
                            |
     Graph-Centric   ●      |      ●   Stream Processing
     Engine                 |          Pipeline
                            |
                            |
     Plugin/Ext      ●      |      ●   Serverless
     Architecture           |          Event Mesh
                            |
     Modular         ●      |
     Monolith               |
                            |
                ────────────┼──────────→ SCALABILITY
                          SWEET
                          SPOT: Hybrid
```

---

## 2. Approach 1: Modular Monolith

### Concept
Single deployable application with clearly separated internal modules. All code lives in one repo, one process, but with strict module boundaries enforced by convention or tooling.

### Architecture

```
┌─────────────────────────────────────────────────────┐
│                    MONOLITH                          │
│                                                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │
│  │ Capture   │  │ AI       │  │ Briefing &       │  │
│  │ Module    │  │ Pipeline │  │ Intelligence     │  │
│  │           │  │ Module   │  │ Module           │  │
│  │ - Gmail   │  │ - Extract│  │ - Daily digest   │  │
│  │ - Calendar│  │ - Classify│  │ - Deal scoring  │  │
│  │ - Webhook │  │ - Enrich │  │ - Recommendations│  │
│  └─────┬─────┘  └─────┬────┘  └────────┬─────────┘  │
│        │              │                │             │
│  ┌─────┴──────────────┴────────────────┴──────────┐  │
│  │              Shared Data Layer                  │  │
│  │           (PostgreSQL + pgvector)               │  │
│  └────────────────────────────────────────────────┘  │
│                                                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │
│  │ Auth     │  │ API      │  │ Background Jobs  │  │
│  │ Module   │  │ (tRPC)   │  │ (Inngest/BullMQ) │  │
│  └──────────┘  └──────────┘  └──────────────────┘  │
└─────────────────────────────────────────────────────┘
```

### Tech Stack
- **Runtime:** Node.js (Next.js API routes + standalone workers)
- **Framework:** Next.js 14+ with App Router
- **DB:** PostgreSQL via Drizzle ORM or Prisma
- **Jobs:** Inngest or BullMQ for background processing
- **AI:** Claude API (direct SDK calls)

### Module Structure
```
src/
├── modules/
│   ├── capture/
│   │   ├── gmail/          # Gmail API integration
│   │   ├── calendar/       # Google Calendar sync
│   │   ├── webhook/        # Incoming webhook handlers
│   │   └── types.ts        # Shared capture types
│   ├── ai-pipeline/
│   │   ├── classify/       # Sales-related classifier
│   │   ├── extract/        # Entity extraction
│   │   ├── summarize/      # Meeting/email summaries
│   │   ├── deal-detect/    # Deal stage inference
│   │   └── enrich/         # Contact enrichment
│   ├── intelligence/
│   │   ├── briefing/       # Daily digest generation
│   │   ├── scoring/        # Deal health scoring
│   │   ├── forecast/       # Signal-based forecasting
│   │   └── alerts/         # Risk & opportunity alerts
│   ├── crm-core/
│   │   ├── contacts/       # Contact CRUD + search
│   │   ├── deals/          # Deal pipeline management
│   │   ├── activities/     # Activity timeline
│   │   └── organizations/  # Company records
│   ├── auth/               # Google OAuth, session mgmt
│   └── api/                # tRPC router definitions
├── workers/
│   ├── email-sync.ts       # Continuous email polling/webhook
│   ├── ai-processor.ts     # AI extraction queue worker
│   └── briefing-gen.ts     # Scheduled briefing generator
└── app/                    # Next.js frontend
    ├── dashboard/
    ├── pipeline/
    ├── briefing/
    └── timeline/
```

### Pros
- Fastest to build (10-12 weeks achievable)
- Single deployment, simple ops
- Easy refactoring — move code between modules freely
- Full-stack type safety with tRPC
- Perfect for a 2-3 person team
- Can extract to microservices later if needed

### Cons
- Scaling ceiling — single process handles all AI workloads
- Background job failures can affect the main app
- Testing the AI pipeline requires running the whole app
- Harder to independently scale email processing vs. AI inference

### When to Choose
- Team of 1-3 engineers
- Need to ship MVP in under 12 weeks
- Fewer than 1,000 users initially
- Want maximum iteration speed

---

## 3. Approach 2: Multi-Agent Orchestrated System

### Concept
Multiple specialized AI agents, each with a distinct role, coordinated by an orchestrator agent. Agents communicate through a shared message bus and can delegate tasks to each other. This mirrors how a real sales team operates — different specialists handling different aspects.

### Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    ORCHESTRATOR AGENT                         │
│         (Routes tasks, manages agent lifecycle,              │
│          resolves conflicts, maintains context)              │
└───────┬──────────┬──────────┬──────────┬──────────┬──────────┘
        │          │          │          │          │
   ┌────▼────┐ ┌───▼────┐ ┌──▼───┐ ┌───▼────┐ ┌───▼─────┐
   │ CAPTURE │ │EXTRACT │ │ENRICH│ │INTEL   │ │BRIEFING │
   │ AGENT   │ │ AGENT  │ │AGENT │ │AGENT   │ │AGENT    │
   │         │ │        │ │      │ │        │ │         │
   │Gmail    │ │Entity  │ │Clear-│ │Deal    │ │Daily    │
   │Calendar │ │parsing │ │bit   │ │scoring │ │digest   │
   │Watch    │ │NER     │ │Apollo│ │Risk    │ │Action   │
   │Sync     │ │Classify│ │PDL   │ │Predict │ │plan     │
   └────┬────┘ └───┬────┘ └──┬───┘ └───┬────┘ └───┬─────┘
        │          │         │         │           │
   ┌────▼──────────▼─────────▼─────────▼───────────▼─────┐
   │              MESSAGE BUS (Redis Streams / NATS)      │
   └──────────────────────┬──────────────────────────────┘
                          │
   ┌──────────────────────▼──────────────────────────────┐
   │              SHARED STATE STORE                      │
   │         (PostgreSQL + Redis + Vector Store)          │
   └─────────────────────────────────────────────────────┘
```

### Agent Definitions

#### Agent 1: Capture Agent
```
Role: "You are the data capture specialist. Your job is to monitor
       email and calendar sources and emit raw interaction events."

Capabilities:
  - Connect to Gmail API via OAuth2
  - Poll/webhook for new emails
  - Sync Google Calendar events
  - Emit events: NEW_EMAIL, NEW_MEETING, MEETING_ENDED

Triggers:
  - Gmail push notification (webhook)
  - Calendar event state change
  - Scheduled poll (fallback, every 2 min)

Output → Message Bus:
  {
    type: "RAW_INTERACTION",
    source: "gmail" | "calendar",
    content: { subject, body, participants, timestamp, threadId },
    userId: "user_123"
  }
```

#### Agent 2: Extraction Agent
```
Role: "You are the data extraction specialist. You take raw interactions
       and extract structured CRM data — contacts, companies, deal signals,
       action items, and sentiment."

Model: Claude Haiku (speed-optimized)

Input: RAW_INTERACTION events from message bus

Processing:
  1. Classify: Is this sales-related? (binary, <100ms)
  2. If yes → Extract:
     - Contact names, titles, companies
     - Deal signals (budget mentions, timeline, decision makers)
     - Action items (follow-ups, deliverables)
     - Sentiment (positive/negative/neutral)
     - Deal stage indicators
  3. Emit structured events

Output → Message Bus:
  {
    type: "EXTRACTED_DATA",
    contacts: [...],
    dealSignals: [...],
    actionItems: [...],
    sentiment: "positive",
    rawInteractionId: "int_456"
  }
```

#### Agent 3: Enrichment Agent
```
Role: "You enrich contact and company records with external data.
       You also detect duplicates and merge records."

Input: EXTRACTED_DATA events with new contacts

Processing:
  1. Deduplicate against existing contacts (fuzzy matching)
  2. Enrich via Clearbit/Apollo/PDL API
  3. Detect job changes (title/company mismatch)
  4. Score data completeness

Output → Message Bus:
  {
    type: "ENRICHED_CONTACT",
    contact: { name, title, company, linkedin, phone, ... },
    enrichmentSource: "clearbit",
    confidence: 0.92
  }
```

#### Agent 4: Intelligence Agent
```
Role: "You analyze deal health, detect risks, identify opportunities,
       and generate predictive insights."

Model: Claude Sonnet (complex reasoning)

Input: All EXTRACTED_DATA + historical patterns

Processing:
  1. Score deal health (0-100) based on:
     - Email response velocity
     - Meeting frequency trend
     - Stakeholder engagement breadth
     - Sentiment trajectory
     - Time in current stage
  2. Detect anomalies:
     - Deal gone silent (no activity in X days)
     - Champion went dark
     - New competitor mentioned
     - Budget objection detected
  3. Generate predictions:
     - Win probability
     - Expected close date
     - Revenue forecast confidence

Output → Message Bus:
  {
    type: "DEAL_INTELLIGENCE",
    dealId: "deal_789",
    healthScore: 73,
    risks: ["champion_silent_5_days"],
    prediction: { winProb: 0.65, closeDate: "2026-04-15" }
  }
```

#### Agent 5: Briefing Agent
```
Role: "You synthesize all intelligence into actionable daily briefings
       and contextual prep notes for upcoming meetings."

Model: Claude Sonnet (synthesis + writing quality)

Triggers:
  - Daily at 7am user's timezone (full briefing)
  - 30 min before each meeting (meeting prep)
  - On-demand via conversational interface

Processing:
  1. Gather: all deal intelligence, pending action items, calendar
  2. Prioritize: rank by urgency × impact
  3. Generate: natural language briefing with specific actions
  4. Deliver: email digest + in-app notification + Slack (if connected)

Output:
  Daily Briefing Email/Notification:
  "Good morning. Here's your focus for today:

   🔴 Acme Corp ($45K) — No response in 5 days. Sarah (champion)
      hasn't opened your last 2 emails. Consider calling her direct
      line or reaching out to the VP of Eng who attended the demo.

   🟡 TechStart ($28K) — Legal review pending. They requested
      updated security docs yesterday at 4pm. You haven't responded.
      → Draft attached. Review and send.

   🟢 DataFlow ($62K) — Strong momentum. 3 meetings this week,
      positive sentiment, budget approved. Push for close date.

   📅 2:00pm — Call with Acme Corp
      Context: Last spoke March 2. They raised concerns about
      API rate limits. Your engineer confirmed no limits on
      their plan. Key attendees: Sarah Chen (Champion),
      Mike Torres (Technical Eval)."
```

#### The Orchestrator
```
Role: "You coordinate all agents, handle failures, resolve conflicts,
       and maintain the overall system state."

Responsibilities:
  1. Route events to appropriate agents
  2. Handle agent failures (retry, fallback, alert)
  3. Resolve conflicts (e.g., two agents update same contact)
  4. Manage rate limits (Gmail API, Claude API)
  5. Priority queue management (real-time vs. batch)
  6. Context window management for long-running analyses

Implementation Options:
  A. Lightweight: Simple event router + retry logic (code, not AI)
  B. Medium: State machine (XState) managing agent workflows
  C. Heavy: LLM-powered orchestrator that reasons about task routing
     (Only justified at scale with complex multi-step workflows)
```

### Multi-Agent Communication Patterns

```
PATTERN 1: Pipeline (most common)
  Capture → Extract → Enrich → Store
  (Sequential, each agent processes and passes forward)

PATTERN 2: Fan-out / Fan-in
  New email arrives →
    ├── Extract Agent (entities)
    ├── Classify Agent (sales-related?)
    └── Sentiment Agent (tone analysis)
  All results → Merge → Store

PATTERN 3: Event-Driven React
  Deal score drops below 50 →
    Intelligence Agent emits DEAL_AT_RISK →
    Briefing Agent adds to next briefing →
    (Optional) Action Agent drafts re-engagement email

PATTERN 4: Collaborative Reasoning
  Complex deal analysis →
    Intelligence Agent: "This deal has mixed signals"
    → Asks Extraction Agent: "Re-analyze last 5 emails for hidden objections"
    → Asks Enrichment Agent: "Has the champion changed roles?"
    → Synthesizes all inputs into final assessment
```

### Implementation with Claude Agent SDK

```typescript
// Using Anthropic's Agent SDK (Claude Agent SDK)
import { Agent, Orchestrator, Tool } from 'claude-agent-sdk';

const captureAgent = new Agent({
  name: 'CaptureAgent',
  model: 'claude-haiku-4-5-20251001',
  systemPrompt: `You monitor email and calendar sources...`,
  tools: [
    new GmailReadTool(),
    new CalendarSyncTool(),
    new WebhookListenerTool(),
  ],
  maxConcurrency: 10,
});

const extractionAgent = new Agent({
  name: 'ExtractionAgent',
  model: 'claude-haiku-4-5-20251001',
  systemPrompt: `You extract structured CRM data from raw interactions...`,
  tools: [
    new EntityExtractorTool(),
    new DealSignalDetectorTool(),
    new SentimentAnalyzerTool(),
  ],
});

const intelligenceAgent = new Agent({
  name: 'IntelligenceAgent',
  model: 'claude-sonnet-4-6',
  systemPrompt: `You analyze deal health and generate predictions...`,
  tools: [
    new DealScorerTool(),
    new PatternMatcherTool(),
    new ForecastTool(),
  ],
});

const orchestrator = new Orchestrator({
  agents: [captureAgent, extractionAgent, enrichmentAgent, intelligenceAgent, briefingAgent],
  router: async (event) => {
    switch (event.type) {
      case 'RAW_INTERACTION': return 'ExtractionAgent';
      case 'EXTRACTED_DATA': return 'EnrichmentAgent';
      case 'ENRICHED_CONTACT': return 'IntelligenceAgent';
      case 'DEAL_INTELLIGENCE': return 'BriefingAgent';
    }
  },
  errorHandler: async (error, agent, event) => {
    // Retry with exponential backoff, then dead-letter queue
  },
});
```

### Alternative: Tool-Use Agent Pattern (Single LLM, Multiple Tools)

Instead of multiple agents, use a single Claude instance with many tools. The LLM decides which tools to call based on the task.

```
┌─────────────────────────────────────┐
│         SINGLE CLAUDE AGENT         │
│    (with tool-use / function calls) │
│                                     │
│  Available Tools:                   │
│  ├── gmail_read_emails()            │
│  ├── gmail_send_email()             │
│  ├── calendar_get_events()          │
│  ├── extract_entities(text)         │
│  ├── enrich_contact(email)          │
│  ├── score_deal(deal_id)            │
│  ├── generate_briefing(user_id)     │
│  ├── update_contact(id, data)       │
│  ├── update_deal(id, data)          │
│  ├── search_interactions(query)     │
│  └── send_notification(user, msg)   │
│                                     │
│  The agent reasons about what to    │
│  do and calls tools as needed.      │
└─────────────────────────────────────┘
```

**Tradeoffs vs. multi-agent:**
- Simpler to build and debug
- Single context window limits complexity
- Higher per-request cost (one large call vs. many small ones)
- Better for on-demand queries, worse for continuous processing

### Pros of Multi-Agent
- Each agent is independently testable and deployable
- Agents can use different models (Haiku for speed, Sonnet for reasoning)
- Natural scaling — add more instances of bottleneck agents
- Fault isolation — one agent failing doesn't crash others
- Mirrors the conceptual model (capture → extract → enrich → analyze → brief)
- Can add new agents without modifying existing ones

### Cons of Multi-Agent
- Significantly more complex to build and debug
- Inter-agent communication adds latency
- State consistency across agents is hard
- Overkill for MVP with <100 users
- Message bus adds infrastructure cost and operational burden
- Agent coordination bugs are subtle and hard to reproduce

### When to Choose
- Team of 3+ engineers with distributed systems experience
- Planning for >1,000 users at launch
- AI processing is the core differentiator and needs independent scaling
- Want to experiment with different AI models per task

---

## 4. Approach 3: Event-Driven Microservices

### Concept
Decompose the system into small, independently deployable services that communicate through events. Each service owns its data and exposes APIs. Events are the source of truth.

### Architecture

```
┌─────────┐    ┌─────────┐    ┌──────────┐    ┌──────────┐
│ Gmail   │    │Calendar │    │ Webhook  │    │ Frontend │
│ Service │    │ Service │    │ Gateway  │    │ (Next.js)│
└────┬────┘    └────┬────┘    └────┬─────┘    └────┬─────┘
     │              │              │                │
     ▼              ▼              ▼                │
┌────────────────────────────────────────┐          │
│         EVENT BUS (Kafka / NATS)       │          │
│                                        │          │
│  Topics:                               │          │
│  - interactions.email.received         │          │
│  - interactions.meeting.ended          │          │
│  - contacts.created                    │          │
│  - contacts.enriched                   │          │
│  - deals.stage_changed                 │          │
│  - deals.score_updated                 │          │
│  - briefings.generated                 │          │
│  - notifications.send                  │          │
└────┬──────┬──────┬──────┬──────┬───────┘          │
     │      │      │      │      │                  │
     ▼      ▼      ▼      ▼      ▼                  │
┌────────┐ ┌───┐ ┌────┐ ┌─────┐ ┌────────┐         │
│AI      │ │CRM│ │Enr-│ │Intel│ │Notif-  │         │
│Extract │ │Svc│ │ich │ │Svc  │ │ication │         │
│Service │ │   │ │Svc │ │     │ │Service │         │
│        │ │   │ │    │ │     │ │        │         │
│Claude  │ │PG │ │API │ │ML + │ │Email + │         │
│Haiku   │ │DB │ │Call│ │LLM  │ │Slack   │         │
└────────┘ └───┘ └────┘ └─────┘ └────────┘         │
                    │                               │
              ┌─────▼───────────────────────────────▼─┐
              │           API GATEWAY (Kong/Traefik)   │
              └────────────────────────────────────────┘
```

### Service Breakdown

| Service | Responsibility | Database | Scale Factor |
|---------|---------------|----------|-------------|
| **Gmail Service** | OAuth, email sync, webhook management | Redis (tokens, sync state) | Per-user email volume |
| **Calendar Service** | Calendar sync, meeting detection | Redis (sync state) | Per-user meeting count |
| **AI Extraction Service** | Classify, extract, summarize | None (stateless) | Per-interaction volume |
| **CRM Core Service** | Contacts, deals, activities, pipeline | PostgreSQL (primary) | Per-record CRUD ops |
| **Enrichment Service** | External data lookup, dedup | PostgreSQL (cache) | Per-new-contact |
| **Intelligence Service** | Deal scoring, forecasting, patterns | PostgreSQL + Redis | Per-deal, daily batch |
| **Briefing Service** | Daily digests, meeting prep | PostgreSQL (templates) | Per-user, daily |
| **Notification Service** | Email, Slack, in-app delivery | Redis (queue) | Per-notification |
| **Auth Service** | OAuth, sessions, team management | PostgreSQL | Per-auth-request |
| **API Gateway** | Rate limiting, routing, auth validation | — | Per-API-call |

### Event Flow Example

```
1. User receives sales email
   → Gmail Service detects via push notification
   → Emits: interactions.email.received { userId, emailData }

2. AI Extraction Service consumes event
   → Calls Claude Haiku: "Classify + extract"
   → Emits: contacts.created { name, email, company }
   → Emits: deals.signal_detected { dealId, signals }
   → Emits: activities.logged { type: "email", summary }

3. Enrichment Service consumes contacts.created
   → Calls Clearbit API
   → Emits: contacts.enriched { contactId, enrichedData }

4. CRM Core Service consumes all events
   → Updates PostgreSQL records
   → Emits: deals.stage_changed (if AI inferred new stage)

5. Intelligence Service consumes deals.stage_changed
   → Recalculates deal score
   → Emits: deals.score_updated { dealId, score, risks }

6. Briefing Service accumulates events throughout the day
   → At 7am: synthesizes into daily briefing
   → Emits: notifications.send { userId, briefing }

7. Notification Service delivers via email + in-app
```

### Pros
- True independent scaling per service
- Technology diversity (different languages/DBs per service if needed)
- Fault isolation
- Clean domain boundaries
- Event sourcing enables full audit trail and replay

### Cons
- Massive operational overhead for a small team
- Distributed transactions are hard (eventual consistency)
- Debugging across services is painful
- 10-12 week MVP timeline is unrealistic
- Need Kubernetes or similar orchestration
- At least 5-7 engineers to do properly

### When to Choose
- Team of 5+ engineers
- Backed by significant funding (Series A+)
- Expecting rapid scale from day one
- Have DevOps/platform engineering capacity

---

## 5. Approach 4: Graph-Centric Relationship Engine

### Concept
CRM is fundamentally about relationships. Model the entire system as a graph where contacts, companies, deals, interactions, and signals are nodes, and relationships between them are edges. AI operates on graph traversals rather than table queries.

### Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   APPLICATION LAYER                      │
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │ Timeline View │  │ Pipeline View│  │ Briefing View │  │
│  └──────┬───────┘  └──────┬───────┘  └───────┬───────┘  │
│         │                 │                   │          │
│  ┌──────▼─────────────────▼───────────────────▼───────┐  │
│  │              GRAPH QUERY ENGINE                     │  │
│  │                                                    │  │
│  │  "Show me everyone at Acme who interacted with     │  │
│  │   anyone on our team in the last 30 days, weighted │  │
│  │   by interaction recency and sentiment"            │  │
│  └────────────────────┬───────────────────────────────┘  │
│                       │                                  │
│  ┌────────────────────▼───────────────────────────────┐  │
│  │              GRAPH DATABASE                         │  │
│  │           (Neo4j / Apache AGE / Memgraph)           │  │
│  │                                                    │  │
│  │  Nodes:                    Edges:                  │  │
│  │  ├── Person               ├── WORKS_AT             │  │
│  │  ├── Company              ├── KNOWS (relationship) │  │
│  │  ├── Deal                 ├── PARTICIPATED_IN      │  │
│  │  ├── Email                ├── RELATED_TO (deal)    │  │
│  │  ├── Meeting              ├── SENT / RECEIVED      │  │
│  │  ├── ActionItem           ├── CHAMPIONS (deal)     │  │
│  │  └── Signal               ├── BLOCKS (deal)        │  │
│  │                           └── INFLUENCES           │  │
│  └────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Graph Model

```cypher
// Example: Relationship map for a deal
(:Person {name: "You"})
  -[:SENT_EMAIL {date: "2026-03-05", sentiment: "positive"}]->
  (:Email {subject: "Follow up on demo"})
  -[:RECEIVED_BY]->
  (:Person {name: "Sarah Chen", title: "VP Engineering"})
  -[:WORKS_AT]->
  (:Company {name: "Acme Corp", size: 200})
  -[:HAS_DEAL]->
  (:Deal {name: "Acme Enterprise", value: 45000, stage: "negotiation"})

// Query: "Who at Acme hasn't been contacted in 14 days?"
MATCH (p:Person)-[:WORKS_AT]->(:Company {name: "Acme Corp"})
WHERE NOT EXISTS {
  MATCH (p)-[:PARTICIPATED_IN]->(i)
  WHERE i.date > date() - duration('P14D')
}
RETURN p.name, p.title

// Query: "What's the relationship strength between us and Acme?"
MATCH path = (us:Person {team: "our_team"})-[*1..3]-(them:Person)-[:WORKS_AT]->(:Company {name: "Acme"})
RETURN sum(relationships(path).strength) as totalStrength
```

### AI Integration with Graph

```
AI LOOP:
  1. New interaction captured
  2. AI extracts entities → creates/updates graph nodes
  3. AI infers relationships → creates/updates edges
  4. Graph algorithms run:
     - PageRank → identify key stakeholders
     - Community detection → map org buying committees
     - Path analysis → find warm introduction paths
     - Temporal analysis → detect relationship decay
  5. AI synthesizes graph insights into briefings
```

### Pros
- Natural model for relationship-heavy CRM
- Powerful queries impossible in SQL (multi-hop relationships, influence mapping)
- AI can reason about relationship graphs more naturally
- Unique competitive moat — no other CRM thinks in graphs
- Enables "warm intro path" and "buying committee mapping" features

### Cons
- Graph DBs are less mature operationally than PostgreSQL
- Team needs graph query expertise (Cypher/GQL)
- Reporting/analytics harder in graph DBs
- Can use PostgreSQL with recursive CTEs for simpler graph queries
- Overkill for MVP — relational DB handles early needs fine

### Hybrid Option: PostgreSQL + Graph Layer
Use PostgreSQL as the primary store but add Apache AGE (PostgreSQL extension for graph queries) or maintain a graph view in Neo4j synced from PostgreSQL.

### When to Choose
- Relationship intelligence is the primary differentiator
- Want "warm intro" and "buying committee" features from day one
- Team has graph DB experience
- Willing to invest in a unique technical moat

---

## 6. Approach 5: Stream Processing Pipeline

### Concept
Treat the CRM as a real-time data processing pipeline. Every interaction is a stream event. AI processors consume streams, enrich them, and output derived streams. The "CRM" is just a materialized view of the processed streams.

### Architecture

```
                         DATA SOURCES
              ┌────────┐ ┌────────┐ ┌────────┐
              │ Gmail  │ │Calendar│ │ Future │
              │ Stream │ │ Stream │ │Sources │
              └───┬────┘ └───┬────┘ └───┬────┘
                  │          │          │
                  ▼          ▼          ▼
         ┌────────────────────────────────────┐
         │      STREAM INGESTION LAYER        │
         │     (Kafka / Redpanda / NATS)      │
         └──────────────┬─────────────────────┘
                        │
         ┌──────────────▼─────────────────────┐
         │      STREAM PROCESSORS              │
         │                                     │
         │  ┌─────────┐ ┌─────────┐ ┌───────┐ │
         │  │Classify  │ │Extract  │ │Enrich │ │
         │  │Processor │ │Processor│ │Process│ │
         │  │(Haiku)   │ │(Haiku)  │ │(APIs) │ │
         │  └────┬─────┘ └────┬────┘ └──┬────┘ │
         │       │            │         │      │
         │  ┌────▼────────────▼─────────▼────┐ │
         │  │      ENRICHED EVENT STREAM     │ │
         │  └───────────────┬────────────────┘ │
         │                  │                  │
         │  ┌───────────────▼────────────────┐ │
         │  │    AGGREGATE PROCESSORS         │ │
         │  │                                │ │
         │  │  ├── Deal Score (windowed)      │ │
         │  │  ├── Activity Rollup (daily)    │ │
         │  │  ├── Forecast (weekly)          │ │
         │  │  └── Anomaly Detection          │ │
         │  └───────────────┬────────────────┘ │
         └──────────────────┼──────────────────┘
                            │
         ┌──────────────────▼──────────────────┐
         │     MATERIALIZED VIEWS               │
         │                                      │
         │  ┌──────────┐ ┌──────────┐ ┌───────┐ │
         │  │ Contact  │ │ Deal     │ │Daily  │ │
         │  │ View     │ │ Pipeline │ │Brief  │ │
         │  │ (PG)     │ │ (PG)    │ │(PG)   │ │
         │  └──────────┘ └──────────┘ └───────┘ │
         └──────────────────────────────────────┘
```

### Key Concepts

**Windowed Aggregations:**
```
Deal Health Score = f(
  emails_last_7_days,      // sliding window
  meeting_frequency_trend,  // tumbling window (weekly)
  sentiment_moving_avg,     // sliding window
  stakeholder_count_delta,  // session window
  days_in_current_stage     // cumulative
)
```

**Stream Topology:**
```
gmail-raw
  → classify-filter (drop non-sales)
  → extract-entities (parallel: contacts, deals, actions)
  → enrich-contacts (external API calls)
  → merge-to-timeline
  → score-deals (windowed aggregation)
  → materialize-to-postgres
  → trigger-briefings (daily scheduled)
```

### Pros
- Natural fit for continuous data processing
- Real-time deal scoring as events flow
- Easy to add new processors (new AI capabilities)
- Full event replay capability (reprocess historical data)
- Excellent for analytics and pattern detection

### Cons
- Kafka/stream infrastructure is heavy for a small team
- High operational complexity
- Latency for simple CRUD operations (read from materialized views)
- Over-engineered for <1,000 users
- Debugging stream topologies is hard

### When to Choose
- Data processing volume is very high (>10,000 emails/day)
- Real-time scoring/alerting is a key differentiator
- Team has stream processing experience (Kafka, Flink, etc.)
- Want to build an analytics-first platform

---

## 7. Approach 6: Plugin/Extension Architecture

### Concept
Build a minimal core CRM with a plugin system. Every major feature — Gmail capture, AI extraction, enrichment, briefings — is a plugin. Third-party developers can extend the system. This mirrors the VSCode or Shopify model.

### Architecture

```
┌──────────────────────────────────────────────────┐
│                  PLUGIN HOST                      │
│                                                  │
│  ┌────────────────────────────────────────────┐  │
│  │              CORE ENGINE                    │  │
│  │  ├── Plugin Lifecycle Manager               │  │
│  │  ├── Event Bus (internal)                   │  │
│  │  ├── Data Access Layer                      │  │
│  │  ├── Auth & Permissions                     │  │
│  │  └── UI Shell (layout, navigation)          │  │
│  └─────────────────┬──────────────────────────┘  │
│                    │                              │
│  ┌─────────────────▼──────────────────────────┐  │
│  │            PLUGIN API                       │  │
│  │  ├── registerDataSource(source)             │  │
│  │  ├── registerProcessor(processor)           │  │
│  │  ├── registerView(component)                │  │
│  │  ├── onEvent(eventType, handler)            │  │
│  │  ├── getRecords(type, query)                │  │
│  │  ├── createRecord(type, data)               │  │
│  │  └── emitEvent(eventType, data)             │  │
│  └─────────────────┬──────────────────────────┘  │
│                    │                              │
│  ┌─────────────────▼──────────────────────────┐  │
│  │              PLUGINS                        │  │
│  │                                             │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐    │  │
│  │  │ Gmail    │ │ AI       │ │ Clearbit │    │  │
│  │  │ Capture  │ │ Extract  │ │ Enrich   │    │  │
│  │  │ Plugin   │ │ Plugin   │ │ Plugin   │    │  │
│  │  └──────────┘ └──────────┘ └──────────┘    │  │
│  │                                             │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐    │  │
│  │  │ Pipeline │ │ Briefing │ │ Forecast │    │  │
│  │  │ View     │ │ Engine   │ │ Plugin   │    │  │
│  │  │ Plugin   │ │ Plugin   │ │          │    │  │
│  │  └──────────┘ └──────────┘ └──────────┘    │  │
│  │                                             │  │
│  │  ┌──────────┐ ┌──────────┐                  │  │
│  │  │ Slack    │ │ Custom   │  ← Third party   │  │
│  │  │ Plugin   │ │ Plugin   │                  │  │
│  │  └──────────┘ └──────────┘                  │  │
│  └─────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────┘
```

### Pros
- Maximum extensibility
- Community can build integrations
- Clean separation of concerns
- Easy to add/remove capabilities
- Each plugin can be tested independently

### Cons
- Plugin API design is extremely hard to get right
- Premature for MVP — you ARE the only developer
- Plugin sandboxing and security is complex
- Performance overhead from plugin abstraction layers
- Nobody will build plugins until you have significant users

### When to Choose
- Platform play (want a marketplace/ecosystem)
- Planning to support many integrations (10+)
- Have strong API design experience
- Post-PMF, when extensibility is a competitive advantage

---

## 8. Approach 7: Serverless Event Mesh

### Concept
Fully serverless architecture where every function is a cloud function triggered by events. No servers to manage. Scale to zero when idle, scale infinitely under load.

### Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   EVENT MESH (EventBridge / Inngest)     │
│                                                         │
│  Events:                                                │
│  email.received → ┌──────────────┐                      │
│                   │ classifyEmail │ (Lambda/Cloud Fn)    │
│                   └──────┬───────┘                      │
│                          │                              │
│  email.classified →  ┌───▼──────────┐                   │
│                      │ extractData  │                   │
│                      └──────┬───────┘                   │
│                             │                           │
│  data.extracted →    ┌──────▼───────┐                   │
│                      │ enrichContact│                   │
│                      └──────┬───────┘                   │
│                             │                           │
│  contact.enriched →  ┌──────▼───────┐                   │
│                      │ updateCRM    │                   │
│                      └──────┬───────┘                   │
│                             │                           │
│  crm.updated →       ┌─────▼────────┐                  │
│                      │ scoreDeal    │                   │
│                      └──────┬───────┘                   │
│                             │                           │
│  schedule.daily →    ┌──────▼───────┐                   │
│                      │genBriefing   │                   │
│                      └──────────────┘                   │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                MANAGED SERVICES                          │
│  ├── Supabase (PostgreSQL + Auth + Realtime)            │
│  ├── Vercel (Next.js frontend + API routes)             │
│  ├── Inngest (event orchestration + scheduling)         │
│  └── Upstash Redis (caching + rate limiting)            │
└─────────────────────────────────────────────────────────┘
```

### Implementation with Inngest

```typescript
// inngest/functions/email-pipeline.ts
import { inngest } from './client';

export const classifyEmail = inngest.createFunction(
  { id: 'classify-email' },
  { event: 'email/received' },
  async ({ event, step }) => {
    const classification = await step.run('classify', async () => {
      return await claude.classify(event.data.emailBody);
    });

    if (classification.isSalesRelated) {
      await step.sendEvent('email/classified', {
        data: { ...event.data, classification }
      });
    }
  }
);

export const extractData = inngest.createFunction(
  { id: 'extract-data', concurrency: { limit: 20 } },
  { event: 'email/classified' },
  async ({ event, step }) => {
    const extracted = await step.run('extract', async () => {
      return await claude.extract(event.data);
    });

    // Fan-out: create contact and update deal in parallel
    await step.sendEvent([
      { name: 'contact/created', data: extracted.contact },
      { name: 'deal/signal-detected', data: extracted.dealSignals },
      { name: 'activity/logged', data: extracted.activity },
    ]);
  }
);

export const generateBriefing = inngest.createFunction(
  { id: 'daily-briefing' },
  { cron: '0 7 * * *' },  // 7am daily
  async ({ step }) => {
    const users = await step.run('get-users', () => db.getActiveUsers());

    // Generate briefings in parallel for all users
    await Promise.all(users.map(user =>
      step.run(`briefing-${user.id}`, () => generateUserBriefing(user))
    ));
  }
);
```

### Pros
- Zero infrastructure management
- Scale to zero (no cost when idle)
- Pay-per-execution pricing
- Each function is simple and testable
- Inngest handles retries, scheduling, concurrency
- Perfect for event-driven AI pipelines
- Very fast to build with Inngest/Vercel combo

### Cons
- Cold start latency on serverless functions
- 10-second timeout on Vercel (15 min on other platforms) — AI calls can be slow
- Debugging distributed serverless is hard
- Vendor lock-in
- Cost can spike unpredictably at scale
- State management across functions requires external store

### When to Choose
- Want minimal ops overhead
- Event-driven pipeline is the core architecture
- Using Inngest or similar orchestration platform
- Team is small and doesn't want to manage infrastructure

---

## 9. Approach 8: Hybrid — Modular Monolith + Multi-Agent (Recommended)

### Concept
Start with a modular monolith for speed, but design the AI layer as a multi-agent system from day one. The application code (API, UI, auth) is monolithic. The AI pipeline is agent-based. Best of both worlds.

### Why This Wins

```
PHASE 1 (MVP, Weeks 1-12):
  Monolith handles: Auth, API, UI, data storage, basic CRUD
  Agent system handles: Email capture, AI extraction, briefing generation
  → Ship fast, iterate fast, prove thesis

PHASE 2 (Post-PMF, Months 4-8):
  Extract high-load services: Gmail sync becomes its own service
  Add agents: Coaching agent, forecasting agent, action agent
  → Scale what needs scaling, keep the rest simple

PHASE 3 (Scale, Months 9+):
  Full service decomposition where needed
  Agent marketplace (users can enable/disable AI capabilities)
  → Platform play
```

### Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        APPLICATION LAYER                         │
│                     (Modular Monolith — Next.js)                 │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌───────────┐  ┌──────────────┐   │
│  │ Auth     │  │ CRM Core │  │ API       │  │ Frontend     │   │
│  │ Module   │  │ Module   │  │ (tRPC)    │  │ (React)      │   │
│  │          │  │          │  │           │  │              │   │
│  │ OAuth    │  │ Contacts │  │ Type-safe │  │ Dashboard    │   │
│  │ Sessions │  │ Deals    │  │ endpoints │  │ Pipeline     │   │
│  │ Teams    │  │ Timeline │  │           │  │ Briefing     │   │
│  └──────────┘  └──────────┘  └───────────┘  └──────────────┘   │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                    DATABASE LAYER                         │   │
│  │              PostgreSQL (Drizzle ORM)                     │   │
│  │  + pgvector for semantic search                          │   │
│  │  + pg_cron for scheduled jobs                            │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
          │                                          ▲
          │ Events (Inngest)                         │ Results
          ▼                                          │
┌──────────────────────────────────────────────────────────────────┐
│                        AI AGENT LAYER                            │
│                   (Multi-Agent via Inngest)                      │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                  ORCHESTRATOR                            │    │
│  │         (Inngest workflow / state machine)               │    │
│  │                                                         │    │
│  │  Event Router:                                          │    │
│  │    email.received    → CaptureAgent → ExtractAgent      │    │
│  │    meeting.ended     → SummarizeAgent                   │    │
│  │    contact.created   → EnrichAgent                      │    │
│  │    schedule.morning  → BriefingAgent                    │    │
│  │    deal.stalled      → AlertAgent                       │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐   │
│  │ Capture    │ │ Extract    │ │ Enrich     │ │ Summarize  │   │
│  │ Agent      │ │ Agent      │ │ Agent      │ │ Agent      │   │
│  │            │ │            │ │            │ │            │   │
│  │ Gmail API  │ │ Claude     │ │ Clearbit   │ │ Claude     │   │
│  │ Cal API    │ │ Haiku      │ │ Apollo     │ │ Sonnet     │   │
│  │ Webhooks   │ │ Fast NER   │ │ PDL        │ │ Synthesis  │   │
│  └────────────┘ └────────────┘ └────────────┘ └────────────┘   │
│                                                                  │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐                   │
│  │ Briefing   │ │ Score      │ │ Action     │  ← Phase 2       │
│  │ Agent      │ │ Agent      │ │ Agent      │                   │
│  │            │ │            │ │            │                   │
│  │ Claude     │ │ Scoring    │ │ Draft      │                   │
│  │ Sonnet     │ │ Algorithm  │ │ emails,    │                   │
│  │ Digest Gen │ │ + ML       │ │ schedule   │                   │
│  └────────────┘ └────────────┘ └────────────┘                   │
└──────────────────────────────────────────────────────────────────┘
```

### Project Structure

```
ai-first-crm/
├── package.json
├── tsconfig.json
├── drizzle.config.ts
│
├── src/
│   ├── app/                          # Next.js App Router (Frontend)
│   │   ├── layout.tsx
│   │   ├── page.tsx                  # Landing / login
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── callback/            # OAuth callback
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx           # Authenticated layout
│   │   │   ├── page.tsx             # Daily briefing (home)
│   │   │   ├── pipeline/            # Deal pipeline (Kanban)
│   │   │   ├── contacts/            # Contact list + detail
│   │   │   ├── deals/[id]/          # Deal detail + timeline
│   │   │   ├── timeline/            # Activity feed
│   │   │   └── settings/            # Integrations, team, billing
│   │   └── api/
│   │       ├── trpc/[trpc]/         # tRPC handler
│   │       └── webhooks/
│   │           ├── gmail/           # Gmail push notifications
│   │           └── stripe/          # Billing webhooks
│   │
│   ├── server/                       # Backend Logic
│   │   ├── db/
│   │   │   ├── schema.ts            # Drizzle schema
│   │   │   ├── migrations/
│   │   │   └── seed.ts
│   │   ├── trpc/
│   │   │   ├── router.ts            # Root router
│   │   │   ├── contacts.ts
│   │   │   ├── deals.ts
│   │   │   ├── activities.ts
│   │   │   ├── briefings.ts
│   │   │   └── settings.ts
│   │   ├── auth/
│   │   │   ├── google-oauth.ts
│   │   │   └── session.ts
│   │   └── integrations/
│   │       ├── gmail/
│   │       │   ├── client.ts         # Gmail API wrapper
│   │       │   ├── sync.ts           # Email sync logic
│   │       │   └── webhook.ts        # Push notification handler
│   │       ├── calendar/
│   │       │   ├── client.ts
│   │       │   └── sync.ts
│   │       └── enrichment/
│   │           ├── clearbit.ts
│   │           └── apollo.ts
│   │
│   ├── agents/                       # AI Agent Layer
│   │   ├── orchestrator.ts           # Event routing + workflow
│   │   ├── capture/
│   │   │   ├── agent.ts              # Capture agent definition
│   │   │   ├── gmail-processor.ts
│   │   │   └── calendar-processor.ts
│   │   ├── extract/
│   │   │   ├── agent.ts              # Extraction agent
│   │   │   ├── prompts.ts            # All extraction prompts
│   │   │   ├── classifier.ts         # Sales email classifier
│   │   │   ├── entity-extractor.ts   # NER for contacts, companies
│   │   │   ├── deal-detector.ts      # Deal signal detection
│   │   │   └── action-extractor.ts   # Action item extraction
│   │   ├── enrich/
│   │   │   ├── agent.ts
│   │   │   ├── dedup.ts              # Fuzzy deduplication
│   │   │   └── enricher.ts           # External data enrichment
│   │   ├── summarize/
│   │   │   ├── agent.ts
│   │   │   ├── email-summary.ts
│   │   │   └── meeting-summary.ts
│   │   ├── intelligence/
│   │   │   ├── agent.ts
│   │   │   ├── deal-scorer.ts        # Deal health algorithm
│   │   │   ├── forecaster.ts         # Signal-based forecasting
│   │   │   └── anomaly-detector.ts   # Stalled deal detection
│   │   ├── briefing/
│   │   │   ├── agent.ts
│   │   │   ├── daily-digest.ts       # Morning briefing generator
│   │   │   └── meeting-prep.ts       # Pre-meeting briefing
│   │   └── shared/
│   │       ├── claude-client.ts      # Anthropic SDK wrapper
│   │       ├── model-selector.ts     # Route to Haiku/Sonnet/Opus
│   │       └── prompt-templates.ts   # Shared prompt patterns
│   │
│   ├── inngest/                      # Event-driven orchestration
│   │   ├── client.ts                 # Inngest client config
│   │   ├── functions/
│   │   │   ├── email-pipeline.ts     # Email capture → extract → enrich
│   │   │   ├── meeting-pipeline.ts   # Meeting → summarize → update
│   │   │   ├── daily-briefing.ts     # Cron: generate morning briefings
│   │   │   ├── deal-scoring.ts       # Periodic deal re-scoring
│   │   │   ├── data-decay-check.ts   # Weekly data freshness check
│   │   │   └── enrichment-batch.ts   # Batch enrichment for new contacts
│   │   └── middleware/
│   │       ├── rate-limiter.ts       # Claude API rate limiting
│   │       └── error-handler.ts      # Retry + dead-letter logic
│   │
│   ├── lib/                          # Shared utilities
│   │   ├── claude.ts                 # Anthropic client singleton
│   │   ├── db.ts                     # Database connection
│   │   ├── redis.ts                  # Redis/Upstash client
│   │   └── utils.ts
│   │
│   └── components/                   # React components
│       ├── ui/                       # shadcn/ui components
│       ├── briefing/
│       │   ├── DailyBriefing.tsx
│       │   └── MeetingPrep.tsx
│       ├── pipeline/
│       │   ├── PipelineBoard.tsx      # Kanban
│       │   └── DealCard.tsx
│       ├── timeline/
│       │   ├── ActivityTimeline.tsx
│       │   └── InteractionCard.tsx
│       ├── contacts/
│       │   ├── ContactList.tsx
│       │   └── ContactDetail.tsx
│       └── chat/
│           └── ConversationalCRM.tsx  # Natural language interface
│
├── prompts/                          # Version-controlled prompts
│   ├── classify-email.md
│   ├── extract-entities.md
│   ├── detect-deal-signals.md
│   ├── summarize-email.md
│   ├── summarize-meeting.md
│   ├── generate-briefing.md
│   ├── score-deal.md
│   └── suggest-next-action.md
│
├── tests/
│   ├── agents/                       # Agent-specific tests
│   │   ├── extract.test.ts
│   │   ├── classify.test.ts
│   │   └── briefing.test.ts
│   ├── integration/
│   │   ├── gmail-sync.test.ts
│   │   └── email-pipeline.test.ts
│   └── e2e/
│       └── onboarding.test.ts
│
└── docs/
    ├── architecture.md
    ├── agent-specs.md
    └── prompt-engineering.md
```

### Database Schema (Core)

```sql
-- Users & Auth
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  google_access_token TEXT,
  google_refresh_token TEXT,
  timezone TEXT DEFAULT 'UTC',
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE team_members (
  team_id UUID REFERENCES teams(id),
  user_id UUID REFERENCES users(id),
  role TEXT DEFAULT 'member', -- admin, manager, member
  PRIMARY KEY (team_id, user_id)
);

-- CRM Core
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id UUID REFERENCES teams(id),
  email TEXT,
  name TEXT,
  title TEXT,
  phone TEXT,
  linkedin_url TEXT,
  company_id UUID REFERENCES companies(id),
  source TEXT, -- 'auto_captured', 'enriched', 'manual'
  enrichment_data JSONB DEFAULT '{}',
  data_quality_score REAL DEFAULT 0,
  last_interaction_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id UUID REFERENCES teams(id),
  name TEXT NOT NULL,
  domain TEXT,
  industry TEXT,
  size_range TEXT,
  enrichment_data JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id UUID REFERENCES teams(id),
  name TEXT NOT NULL,
  value DECIMAL,
  currency TEXT DEFAULT 'USD',
  stage TEXT DEFAULT 'identified', -- identified, qualified, proposal, negotiation, closed_won, closed_lost
  stage_changed_at TIMESTAMPTZ DEFAULT now(),
  health_score REAL DEFAULT 50,
  win_probability REAL,
  expected_close_date DATE,
  ai_stage_confidence REAL, -- how confident the AI is in the stage
  owner_id UUID REFERENCES users(id),
  company_id UUID REFERENCES companies(id),
  signals JSONB DEFAULT '{}', -- AI-detected signals
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE deal_contacts (
  deal_id UUID REFERENCES deals(id),
  contact_id UUID REFERENCES contacts(id),
  role TEXT, -- 'champion', 'decision_maker', 'influencer', 'blocker', 'user'
  PRIMARY KEY (deal_id, contact_id)
);

-- Activity & Interactions
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id UUID REFERENCES teams(id),
  user_id UUID REFERENCES users(id),
  type TEXT NOT NULL, -- 'email_sent', 'email_received', 'meeting', 'note', 'call'
  subject TEXT,
  summary TEXT, -- AI-generated summary
  raw_content TEXT, -- original content (encrypted)
  sentiment TEXT, -- 'positive', 'neutral', 'negative'
  sentiment_score REAL,
  action_items JSONB DEFAULT '[]',
  source_id TEXT, -- Gmail message ID, calendar event ID, etc.
  source_type TEXT, -- 'gmail', 'calendar', 'manual'
  contact_id UUID REFERENCES contacts(id),
  deal_id UUID REFERENCES deals(id),
  company_id UUID REFERENCES companies(id),
  metadata JSONB DEFAULT '{}',
  occurred_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- AI Processing
CREATE TABLE ai_extractions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id UUID REFERENCES activities(id),
  model_used TEXT, -- 'claude-haiku-4-5', 'claude-sonnet-4-6'
  extraction_type TEXT, -- 'classify', 'extract', 'summarize', 'score'
  input_tokens INTEGER,
  output_tokens INTEGER,
  result JSONB,
  confidence REAL,
  processing_time_ms INTEGER,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE briefings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  type TEXT, -- 'daily_digest', 'meeting_prep', 'deal_alert'
  content TEXT NOT NULL, -- Generated briefing content
  deals_referenced UUID[], -- Array of deal IDs mentioned
  delivered_via TEXT[], -- ['email', 'in_app', 'slack']
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Sync State
CREATE TABLE sync_state (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  provider TEXT NOT NULL, -- 'gmail', 'calendar'
  last_sync_token TEXT, -- Gmail history ID / Calendar sync token
  last_synced_at TIMESTAMPTZ,
  status TEXT DEFAULT 'active', -- 'active', 'paused', 'error'
  error_message TEXT
);

-- Indexes
CREATE INDEX idx_contacts_email ON contacts(email);
CREATE INDEX idx_contacts_company ON contacts(company_id);
CREATE INDEX idx_activities_contact ON activities(contact_id);
CREATE INDEX idx_activities_deal ON activities(deal_id);
CREATE INDEX idx_activities_occurred ON activities(occurred_at DESC);
CREATE INDEX idx_deals_team_stage ON deals(team_id, stage);
CREATE INDEX idx_deals_owner ON deals(owner_id);
CREATE INDEX idx_briefings_user ON briefings(user_id, created_at DESC);

-- Full-text search
ALTER TABLE contacts ADD COLUMN search_vector tsvector
  GENERATED ALWAYS AS (
    to_tsvector('english', coalesce(name, '') || ' ' || coalesce(email, '') || ' ' || coalesce(title, ''))
  ) STORED;
CREATE INDEX idx_contacts_search ON contacts USING gin(search_vector);

ALTER TABLE activities ADD COLUMN search_vector tsvector
  GENERATED ALWAYS AS (
    to_tsvector('english', coalesce(subject, '') || ' ' || coalesce(summary, ''))
  ) STORED;
CREATE INDEX idx_activities_search ON activities USING gin(search_vector);
```

### Agent Orchestration with Inngest

```typescript
// src/inngest/functions/email-pipeline.ts

import { inngest } from '../client';
import { classifyEmail } from '@/agents/extract/classifier';
import { extractEntities } from '@/agents/extract/entity-extractor';
import { detectDealSignals } from '@/agents/extract/deal-detector';
import { enrichContact } from '@/agents/enrich/enricher';
import { deduplicateContact } from '@/agents/enrich/dedup';

export const emailPipeline = inngest.createFunction(
  {
    id: 'email-pipeline',
    concurrency: { limit: 50 },
    retries: 3,
  },
  { event: 'email/received' },
  async ({ event, step }) => {
    const { userId, emailData } = event.data;

    // Step 1: Classify — is this sales-related?
    const classification = await step.run('classify', async () => {
      return classifyEmail(emailData);
    });

    if (!classification.isSalesRelated) {
      return { status: 'skipped', reason: 'not_sales_related' };
    }

    // Step 2: Extract entities (contacts, companies, signals)
    const extraction = await step.run('extract', async () => {
      return extractEntities(emailData, classification);
    });

    // Step 3: Detect deal signals
    const dealSignals = await step.run('detect-deals', async () => {
      return detectDealSignals(emailData, extraction);
    });

    // Step 4: Process contacts (deduplicate + enrich) — parallel
    const contactResults = await Promise.all(
      extraction.contacts.map((contact, i) =>
        step.run(`process-contact-${i}`, async () => {
          const existing = await deduplicateContact(contact, userId);
          if (existing) return { action: 'merged', contact: existing };

          const enriched = await enrichContact(contact);
          return { action: 'created', contact: enriched };
        })
      )
    );

    // Step 5: Create activity record + update deal
    const activity = await step.run('create-activity', async () => {
      return db.createActivity({
        userId,
        type: emailData.direction,
        subject: emailData.subject,
        summary: extraction.summary,
        sentiment: extraction.sentiment,
        actionItems: extraction.actionItems,
        contactId: contactResults[0]?.contact.id,
        dealId: dealSignals.dealId,
        sourceId: emailData.messageId,
        sourceType: 'gmail',
        occurredAt: emailData.date,
      });
    });

    // Step 6: If deal signals found, update deal scoring
    if (dealSignals.dealId) {
      await step.sendEvent('deal/activity-logged', {
        data: {
          dealId: dealSignals.dealId,
          activityType: emailData.direction,
          sentiment: extraction.sentiment,
          signals: dealSignals.signals,
        },
      });
    }

    return {
      status: 'processed',
      contacts: contactResults.length,
      dealUpdated: !!dealSignals.dealId,
    };
  }
);
```

### Conversational Interface (Chat with your CRM)

```typescript
// src/agents/conversational/agent.ts

const CONVERSATIONAL_CRM_PROMPT = `
You are a sales assistant with access to the user's CRM data.
You can answer questions about deals, contacts, activities, and pipeline.
You can also take actions like updating deal stages or creating follow-up tasks.

Available tools:
- search_contacts(query): Find contacts by name, email, company
- get_deal(id): Get deal details with full activity timeline
- list_deals(filters): List deals by stage, owner, value, health
- get_timeline(contact_id): Get interaction history for a contact
- update_deal(id, updates): Update deal stage, value, notes
- create_followup(contact_id, due_date, note): Schedule follow-up
- get_briefing(): Get today's briefing on demand
- forecast(): Get current pipeline forecast

Always cite specific data. Never fabricate interactions or metrics.
If you're unsure, say so and offer to look up the information.
`;

// User: "What's happening with the Acme deal?"
// Agent calls: get_deal({ name: "Acme" }), get_timeline({ deal: "acme_id" })
// Agent responds with synthesis of deal status, recent activity, and recommended next steps
```

### Pros of Hybrid Approach
- **Fast MVP** — monolith ships in 10-12 weeks
- **Agent architecture ready** — AI layer is properly separated from day one
- **Right-sized complexity** — simple where simple works, sophisticated where it matters
- **Clear evolution path** — extract services as needed, never a big rewrite
- **Optimal model usage** — Haiku for speed-critical, Sonnet for quality-critical
- **Testable** — agents can be tested independently with mock data
- **Observable** — Inngest provides visibility into every pipeline step

### Cons
- Still more complex than a pure monolith
- Inngest adds a dependency
- Agent boundaries need careful design upfront
- Two mental models (monolith + agents) for the team to hold

---

## 10. AI Agent Architecture Deep Dive

Regardless of the overall architecture, the AI agent layer has its own design decisions.

### Model Selection Strategy

```
┌──────────────────────────────────────────────────────────┐
│                 MODEL SELECTION MATRIX                    │
│                                                          │
│  Task                    │ Model         │ Latency │Cost │
│  ────────────────────────┼───────────────┼─────────┼─────│
│  Email classification    │ Haiku 4.5     │ <500ms  │ $$  │
│  Entity extraction       │ Haiku 4.5     │ <1s     │ $$  │
│  Email summarization     │ Haiku 4.5     │ <1s     │ $$  │
│  Meeting summarization   │ Sonnet 4.6    │ 2-5s    │ $$$ │
│  Deal stage inference    │ Sonnet 4.6    │ 1-3s    │ $$$ │
│  Daily briefing gen      │ Sonnet 4.6    │ 5-10s   │ $$$ │
│  Complex deal analysis   │ Opus 4.6      │ 10-30s  │ $$$$│
│  Conversational queries  │ Sonnet 4.6    │ 2-5s    │ $$$ │
│  Anomaly detection       │ Haiku 4.5     │ <1s     │ $$  │
│  Forecast synthesis      │ Sonnet 4.6    │ 3-8s    │ $$$ │
└──────────────────────────────────────────────────────────┘
```

### Prompt Engineering Architecture

```
PROMPT STRUCTURE (for extraction):

[SYSTEM]
You are a CRM data extraction specialist. Given a sales email,
extract structured data according to the schema below.

SCHEMA:
{
  "contacts": [{ "name": str, "email": str, "title": str?, "company": str? }],
  "deal_signals": {
    "budget_mentioned": bool,
    "timeline_mentioned": bool,
    "decision_maker_identified": bool,
    "competitor_mentioned": str?,
    "objection_raised": str?,
    "next_step_proposed": str?
  },
  "action_items": [{ "description": str, "owner": str, "due": str? }],
  "sentiment": "positive" | "neutral" | "negative",
  "summary": str (2-3 sentences),
  "stage_indicators": "prospecting" | "qualification" | "demo" | "proposal" | "negotiation" | "closing"
}

RULES:
- Only extract what is explicitly stated. Never infer or fabricate.
- If a field is unclear, omit it rather than guessing.
- For contacts, prefer extracting from email headers + signature blocks.
- sentiment should reflect the PROSPECT's tone, not the sender's.

[USER]
From: john@acmecorp.com
To: sarah@ourcompany.com
Subject: Re: Enterprise plan pricing
Date: March 5, 2026

Hi Sarah,

Thanks for the demo yesterday — the team was impressed, especially
with the auto-capture feature. We'd like to move forward but need
to get budget approval from our VP of Finance (Mike Torres).
Can you send over updated pricing for 25 seats? We're hoping to
have a decision by end of March.

Best,
John Chen
Head of Sales Operations
Acme Corp
```

### Evaluation & Quality Framework

```
AGENT QUALITY METRICS:

1. Extraction Accuracy
   - Precision: % of extracted entities that are correct
   - Recall: % of actual entities that were extracted
   - Target: >95% precision, >90% recall
   - Measure: Sample 100 emails weekly, human-grade against AI

2. Classification Accuracy
   - Sales-related email classification
   - Target: >98% accuracy (false negatives are worse than false positives)
   - Measure: Confusion matrix on labeled dataset

3. Summary Quality
   - Human rating (1-5) on a sample of summaries
   - Target: >4.0 average
   - Key criteria: accuracy, completeness, conciseness

4. Deal Stage Inference
   - Compare AI-inferred stage to actual stage (determined retrospectively)
   - Target: >80% agreement
   - Allow ±1 stage tolerance

5. Briefing Usefulness
   - User engagement: % of briefings opened/read
   - User action: % of briefing recommendations acted upon
   - User rating: in-app thumbs up/down
   - Target: >70% open rate, >30% action rate

6. Latency
   - P50, P95, P99 for each agent
   - Email classification: <500ms (P95)
   - Full extraction: <2s (P95)
   - Briefing generation: <15s (P95)
```

### Handling AI Failures

```
FAILURE MODES & MITIGATIONS:

1. Claude API down/slow
   → Queue events in Redis, process when back
   → Degrade gracefully: show raw email instead of summary
   → Alert: if queue > 100 events, notify ops

2. Extraction hallucination
   → Always link to source email (user can verify)
   → Confidence score on every extraction
   → Flag low-confidence extractions for human review
   → "AI suggested" badge on auto-created records

3. Misclassification (sales email missed)
   → User can manually trigger re-processing
   → Periodic batch re-scan of "non-sales" emails
   → Learn from corrections (store as training data for future fine-tuning)

4. Deal stage wrong
   → One-click correction by rep
   → Log corrections as training signal
   → Show AI confidence: "Stage: Negotiation (87% confidence)"

5. Rate limits hit
   → Priority queue: real-time events > batch processing
   → Exponential backoff with jitter
   → Fall back to simpler/faster model (Haiku if Sonnet limited)
```

---

## 11. Data Architecture Options

### Option A: Single PostgreSQL (Recommended for MVP)

```
PostgreSQL
├── CRM data (contacts, deals, activities)
├── User/auth data
├── AI extraction results
├── Full-text search (built-in tsvector)
├── Vector search (pgvector extension)
├── JSON data (JSONB columns for flexible fields)
└── Scheduled jobs (pg_cron)

+ Redis (Upstash)
├── Session cache
├── Rate limiting
├── Event queue (temporary)
└── Gmail sync state
```

### Option B: Polyglot Persistence

```
PostgreSQL     → CRM records, auth, billing
Redis          → Cache, sessions, real-time state
Elasticsearch  → Full-text search, log analysis
Neo4j          → Relationship graph queries
S3             → Email content archive, attachments
Pinecone       → Vector embeddings for semantic search
```

### Option C: Event-Sourced

```
Event Store (Kafka/EventStoreDB) → Source of truth (all events)
PostgreSQL                        → Read model (materialized views)
Redis                             → Real-time projections
```

**Recommendation:** Start with Option A. PostgreSQL handles everything for the first 10,000 users. Add specialized stores only when PostgreSQL becomes a bottleneck for a specific workload.

---

## 12. Integration Architecture

### Gmail Integration Deep Dive

```
TWO APPROACHES:

APPROACH 1: Push (Gmail Push Notifications)
  - Register webhook with Gmail API
  - Google sends POST to your endpoint when mailbox changes
  - You fetch new emails via History API
  - Pros: Real-time, efficient
  - Cons: Webhook reliability issues, renewal required every 7 days

APPROACH 2: Pull (Polling)
  - Poll Gmail API every 1-5 minutes
  - Use History API with historyId to get only new changes
  - Pros: Simpler, more reliable
  - Cons: Slight delay, more API calls

RECOMMENDED: Push primary, poll as fallback
  - Register push notification
  - Poll every 5 minutes as safety net
  - If push misses something, poll catches it
  - Deduplicate by messageId

GMAIL API FLOW:
  1. User grants OAuth2 access (scope: gmail.readonly + gmail.send)
  2. Store refresh token (encrypted)
  3. Register push notification for mailbox changes
  4. On notification: fetch new messages via messages.list + messages.get
  5. Parse email: headers, body (handle multipart MIME), attachments
  6. Send to AI extraction pipeline
  7. Track historyId for incremental sync
```

### Calendar Integration

```
GOOGLE CALENDAR FLOW:
  1. User grants calendar.readonly scope
  2. Sync existing events (last 90 days)
  3. Watch for changes via Calendar API push
  4. On new/updated event:
     - Extract attendees (name, email)
     - Cross-reference with contacts DB
     - 30 min before: generate meeting prep briefing
     - After event end time: prompt for/generate meeting summary
  5. Auto-create contacts for new attendees
```

### Future Integration Architecture

```
INTEGRATION LAYER (Phase 2+):

┌──────────────────────────────────────┐
│         UNIFIED ADAPTER LAYER        │
│                                      │
│  Interface: IDataSource              │
│  ├── connect(credentials)            │
│  ├── sync(since: Date)               │
│  ├── watch(callback)                 │
│  ├── getInteraction(id)              │
│  └── disconnect()                    │
│                                      │
│  Implementations:                    │
│  ├── GmailAdapter                    │
│  ├── OutlookAdapter     (Phase 2)    │
│  ├── SlackAdapter        (Phase 2)    │
│  ├── ZoomAdapter         (Phase 3)    │
│  ├── GongAdapter         (Phase 3)    │
│  └── LinkedInAdapter     (Phase 3)    │
└──────────────────────────────────────┘
```

---

## 13. Deployment & Infrastructure Strategies

### Strategy A: Vercel + Managed Services (Recommended for MVP)

```
Vercel
├── Next.js frontend + API routes
├── Edge functions for webhooks
└── Cron jobs (limited)

Supabase (or Neon)
├── PostgreSQL database
├── Auth (Google OAuth)
├── Realtime subscriptions
└── Storage (if needed)

Inngest (or Trigger.dev)
├── Background job orchestration
├── Event-driven pipelines
├── Scheduled tasks (daily briefings)
└── Retry + error handling

Upstash
├── Redis (caching, rate limiting)
└── QStash (message queue)

Anthropic API
└── Claude models (Haiku, Sonnet, Opus)

Total cost at 100 users: ~$200-400/month infrastructure
```

### Strategy B: Container-Based (for more control)

```
Railway / Fly.io / Render
├── Next.js app container
├── Worker container (background jobs)
└── Redis container

Neon / Supabase
└── PostgreSQL (managed)

BullMQ (on Redis)
└── Job queue management

Total cost at 100 users: ~$150-300/month
```

### Strategy C: Kubernetes (for scale)

```
AWS EKS / GCP GKE
├── App deployment (pods)
├── Worker deployment (pods)
├── Ingress controller
├── HPA (auto-scaling)
└── Service mesh

AWS RDS / Cloud SQL
└── PostgreSQL

AWS ElastiCache
└── Redis

Only justified at 1,000+ users. Significant ops overhead.
```

---

## 14. Build Sequence & Phasing

### Phase 1: Foundation (Weeks 1-4)

```
Week 1-2: Core Setup
├── Initialize Next.js project with TypeScript
├── Set up PostgreSQL (Supabase/Neon) + Drizzle ORM
├── Define database schema + run migrations
├── Implement Google OAuth login
├── Basic app layout + authenticated routes
├── Set up Inngest for background jobs
└── Deploy to Vercel (CI/CD from day 1)

Week 3-4: Gmail Integration
├── Gmail API OAuth2 flow (request permissions)
├── Email sync: fetch last 90 days of emails
├── Gmail push notifications (webhook)
├── Email parsing: extract headers, body, attachments
├── Store raw emails in activities table
├── Basic activity timeline view (raw, no AI yet)
└── Google Calendar sync (events + attendees)
```

### Phase 2: AI Pipeline (Weeks 5-8)

```
Week 5-6: Extraction Agents
├── Email classifier (sales-related? Claude Haiku)
├── Entity extractor (contacts, companies from emails)
├── Auto-contact creation from extracted entities
├── Deal signal detector (budget, timeline, decision makers)
├── Email summarization agent
├── Inngest pipeline: email → classify → extract → store
└── Test against 100+ real sales emails, iterate prompts

Week 7-8: CRM Core
├── Contact list view (auto-populated from emails)
├── Deal pipeline view (Kanban board)
├── Deal detection: auto-create deals from signal clusters
├── Activity timeline per contact and per deal
├── Basic contact enrichment (Clearbit/Apollo)
├── Contact deduplication (fuzzy matching)
└── Deal stage inference from conversation patterns
```

### Phase 3: Intelligence (Weeks 9-12)

```
Week 9-10: Daily Briefing
├── Briefing agent: synthesize overnight activity
├── Deal health scoring algorithm
├── Stalled deal detection (no activity in X days)
├── Follow-up reminder detection (action items from emails)
├── Morning email digest generation + delivery
├── In-app briefing view (home page)
└── Meeting prep: pre-meeting briefing with context

Week 11-12: Polish & Launch Prep
├── Onboarding flow (5-minute test)
├── Settings: integrations, notification preferences
├── Manager dashboard: pipeline summary, forecast
├── Signal-based forecasting (basic)
├── Error handling, edge cases, performance optimization
├── Security review: encrypted tokens, data access controls
├── Landing page + documentation
└── Deploy production environment
```

### Phase 4: Pilot & Iterate (Weeks 13-20)

```
Week 13-14: Launch to Pilots
├── Onboard 5-10 pilot teams
├── White-glove onboarding support
├── Monitor: adoption, data quality, AI accuracy
├── Collect feedback continuously

Week 15-20: Iterate
├── Fix top 5 issues from pilot feedback
├── Improve extraction accuracy (prompt iteration)
├── Add most-requested features
├── Implement billing (Stripe)
├── A/B test briefing formats
└── Measure: time saved per rep, adoption rate, data accuracy
```

### Phase 5: Scale (Months 6+)

```
├── Outlook/Microsoft 365 integration
├── Slack integration (capture + deliver)
├── Call recording integration (Gong/Zoom partnership)
├── Advanced coaching agent (next-best-action)
├── Conversational CRM interface (chat with your data)
├── Team collaboration features
├── Custom reporting
├── API for integrations
├── Mobile app
└── SOC 2 compliance
```

---

## 15. Comparison Matrix

| Criterion | Monolith | Multi-Agent | Microservices | Graph | Stream | Plugin | Serverless | **Hybrid** |
|-----------|----------|-------------|---------------|-------|--------|--------|------------|------------|
| **MVP Speed** | ★★★★★ | ★★★ | ★★ | ★★★ | ★★ | ★★ | ★★★★ | **★★★★** |
| **Scalability** | ★★ | ★★★★ | ★★★★★ | ★★★ | ★★★★★ | ★★★ | ★★★★ | **★★★★** |
| **AI Flexibility** | ★★ | ★★★★★ | ★★★★ | ★★★ | ★★★ | ★★★★ | ★★★ | **★★★★★** |
| **Team Size (2-3)** | ★★★★★ | ★★★ | ★ | ★★★ | ★★ | ★★ | ★★★★ | **★★★★** |
| **Operational Cost** | ★★★★★ | ★★★ | ★★ | ★★★ | ★★ | ★★★ | ★★★★ | **★★★★** |
| **Debuggability** | ★★★★★ | ★★★ | ★★ | ★★★ | ★★ | ★★★ | ★★★ | **★★★★** |
| **Future-Proofing** | ★★ | ★★★★ | ★★★★★ | ★★★★ | ★★★★ | ★★★★★ | ★★★ | **★★★★** |
| **Competitive Moat** | ★ | ★★★★ | ★★ | ★★★★★ | ★★★ | ★★★ | ★★ | **★★★★** |
| **Total** | 27 | 29 | 23 | 26 | 23 | 24 | 25 | **33** |

---

## 16. Final Recommendation

### Build the Hybrid: Modular Monolith + Multi-Agent AI Layer

```
WHY THIS WINS:

1. SPEED: Ship MVP in 10-12 weeks (monolith speed)
2. AI-NATIVE: Agent architecture gives you the best AI flexibility
3. RIGHT-SIZED: Not over-engineered, not under-designed
4. EVOLVABLE: Extract services later without rewriting
5. TESTABLE: Agents are independently testable units
6. COST-EFFECTIVE: ~$200-400/mo infrastructure until 1,000 users

THE STACK:
├── Next.js 14+ (App Router + API Routes + tRPC)
├── PostgreSQL (Supabase/Neon + Drizzle ORM + pgvector)
├── Claude API (Haiku for speed, Sonnet for quality)
├── Inngest (event-driven agent orchestration)
├── Redis/Upstash (cache + rate limiting)
├── Vercel (hosting)
└── PostHog + Sentry (analytics + errors)

THE AGENTS:
├── Capture Agent (Gmail/Calendar → raw events)
├── Extraction Agent (raw events → structured CRM data)
├── Enrichment Agent (contacts → enriched contacts)
├── Summarization Agent (interactions → summaries)
├── Intelligence Agent (deal data → scores + predictions)
├── Briefing Agent (all data → daily action plan)
└── Conversational Agent (user queries → answers + actions)

WEEK 1 ACTION:
├── Initialize repo, install deps, deploy skeleton
├── Gmail OAuth + first email fetch
├── First extraction prompt tested against 50 emails
└── Database schema created and migrated
```

### The Guiding Principle

> **Build the monolith fast. Make the AI layer smart. Let clean data compound. Ship the smallest thing that proves reps never need to touch a CRM form again.**

---

## Appendix: Technology Decision Records

### ADR-001: Why Next.js over separate frontend/backend
- Single codebase, single deploy, single mental model
- tRPC gives end-to-end type safety
- SSR for marketing pages / SEO
- API routes handle webhooks and simple endpoints
- Inngest handles everything API routes can't (long-running, scheduled)

### ADR-002: Why PostgreSQL over MongoDB/DynamoDB
- CRM data is inherently relational (contacts ↔ companies ↔ deals ↔ activities)
- ACID transactions matter for data integrity
- pgvector for future semantic search
- pg_cron for scheduled jobs
- JSONB columns provide NoSQL flexibility where needed
- Decades of ecosystem maturity

### ADR-003: Why Claude API over OpenAI/Gemini
- Best structured extraction quality (critical for CRM data)
- Best summarization quality (critical for briefings)
- Best instruction following (critical for complex prompts)
- Haiku/Sonnet/Opus tiering maps perfectly to our speed/quality needs
- Tool use support for conversational CRM interface
- Strong safety/alignment (important for handling customer data)

### ADR-004: Why Inngest over BullMQ/Temporal
- Event-driven model matches our pipeline architecture
- Built-in scheduling (daily briefings)
- Retry/error handling out of the box
- Step functions for multi-step agent workflows
- Good developer experience and observability UI
- Scales with Vercel deployment model

### ADR-005: Why not fine-tuned models
- Premature optimization — prompt engineering handles MVP needs
- Fine-tuning requires labeled training data we don't have yet
- Claude's instruction following is strong enough for extraction/summarization
- Cost of maintaining fine-tuned models vs. prompt iteration
- Revisit after 6+ months of production data
