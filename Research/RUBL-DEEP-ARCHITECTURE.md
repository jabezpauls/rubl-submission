# Rubl Deep Architecture: How the AI-Native System Actually Works

> **Date:** April 2026
> **Purpose:** Define the internal mechanics of Rubl — not what tech stack, but HOW the AI-first engine runs, how modules talk to each other, how data flows, how decisions are made, and how the human stays in control.
> **Audience:** The building team. This is the blueprint.

---

## Part 1: The Core Principle

Every piece of software ever built for business follows the same pattern:

```
TRADITIONAL:  Human does work → Software records it
```

Rubl inverts this:

```
RUBL:  System observes signals → AI does work → Human approves/overrides
```

But "AI does the work" is dangerously vague. Here's what it actually means, mechanically:

```
1. SIGNALS arrive (emails, calendar events, user actions, time-based triggers, external webhooks)
2. EVENTS are emitted into the system's event bus
3. HANDLERS pick up events and decide what to do
4. For SIMPLE decisions: deterministic code executes (no AI needed)
5. For COMPLEX decisions: an AI Processing Unit classifies/extracts/generates
6. PROPOSED ACTIONS are created (not executed)
7. Based on AUTONOMY LEVEL: action auto-executes OR waits for human approval
8. MUTATIONS happen (database writes, emails sent, notifications pushed)
9. MUTATIONS emit new events (the cycle continues)
10. Everything is LOGGED for audit, learning, and undo
```

This is the entire system. Every feature, every module, every "AI-native" behavior is an instance of this loop.

---

## Part 2: The Universal Entity Model

### Why This Matters

The #1 architectural mistake in business software is building separate data models per module and then trying to integrate them. ERPNext/Frappe and Zoho both succeed because they own a **unified entity model** — every business object (contact, invoice, employee, task) is the same kind of thing, stored the same way, queryable the same way.

For Rubl, this means: a Contact in CRM, an Employee in HRMS, a Client on an Invoice, and an Assignee on a Task are all the **same underlying entity** — a Person. The modules are VIEWS on a shared reality, not separate databases.

### The Entity Graph

```
                    ┌─────────────┐
                    │   PERSON    │
                    │             │
                    │ (contact,   │
                    │  employee,  │
                    │  user,      │
                    │  vendor)    │
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
        ┌─────▼─────┐ ┌───▼────┐ ┌────▼─────┐
        │ ORGANIZATION│ │  DEAL  │ │ PROJECT  │
        │            │ │        │ │          │
        │ (company,  │ │(sales  │ │(task     │
        │  client,   │ │ opp,   │ │ board,   │
        │  employer) │ │ pipeline│ │ sprint)  │
        └─────┬──────┘ └───┬────┘ └────┬─────┘
              │            │            │
              │     ┌──────┼──────┐     │
              │     │      │      │     │
          ┌───▼─────▼┐ ┌──▼───┐ ┌▼─────▼───┐
          │ INVOICE   │ │TASK  │ │ ACTIVITY  │
          │           │ │      │ │           │
          │(billing,  │ │(todo,│ │(email,    │
          │ expense,  │ │ action│ │ call,     │
          │ payment)  │ │ item)│ │ meeting,  │
          └───────────┘ └──────┘ │ note)     │
                                 └───────────┘
```

### The Six Core Entities

Everything in Rubl is one of six entity types. Each module is a LENS over these entities, not a separate data store.

| Entity | What It Represents | Used By |
|--------|--------------------|---------|
| **Person** | Any human being. Can be a contact, employee, vendor, or the user themselves. | CRM, HRMS, PM, Comms |
| **Organization** | A company, client, employer, or vendor. | CRM, Accounts, HRMS |
| **Deal** | A sales opportunity with stages, value, and probability. | CRM, Accounts |
| **Project** | A container for tasks with a goal, timeline, and team. | PM, CRM (post-sale) |
| **Task** | A single unit of work with an owner, status, and due date. | PM, CRM (follow-ups), HRMS (onboarding) |
| **Activity** | Something that happened — an email, call, meeting, note, payment, leave request. | Everything. This is the universal event record. |

### Relationships Are First-Class

Entities connect through typed relationships, not just foreign keys:

```
Person --[works_at]--> Organization
Person --[assigned_to]--> Task
Person --[participates_in]--> Deal
Person --[attended]--> Activity (meeting)
Deal --[belongs_to]--> Organization
Deal --[generates]--> Invoice (activity)
Project --[for_client]--> Organization
Project --[contains]--> Task
Task --[extracted_from]--> Activity (meeting/email)
Activity --[involves]--> Person (multiple)
Activity --[relates_to]--> Deal, Project, Invoice (polymorphic)
```

The AI layer can **traverse this graph** to answer questions like: "Show me everything related to Acme Corp" → finds the org, its people, their deals, activities on those deals, projects for that client, invoices, and tasks. One query, all modules.

### Every Entity Has Common Properties

```
Every entity in the system carries:
├── id (UUID)
├── org_id (multi-tenant isolation)
├── created_by (Person who created it, or "system" for AI-created)
├── created_at / updated_at
├── source (manual | email_auto | calendar_auto | ai_generated | import | integration)
├── confidence (null for manual, 0.0-1.0 for AI-generated)
├── tags[] (user-defined labels)
├── custom_fields{} (JSON, user-defined per entity type)
└── is_archived (soft delete)
```

The `source` and `confidence` fields are critical — they tell the UI whether to show a confidence badge and they tell the AI whether to trust this data for downstream reasoning.

---

## Part 2.5: The Three-Layer Data Model

### Why Not "Just SQL" or "Just Vectors"

Business platforms need BOTH exact data operations (sum all invoices, filter overdue, update a deal stage) AND semantic understanding (find emails about budget concerns, contacts similar to best customers). Neither SQL alone nor vector databases alone can handle both. Rubl uses three data layers inside a **single PostgreSQL database**:

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   LAYER 1: STRUCTURED (PostgreSQL columns)              │
│   ─────────────────────────────────────────              │
│   The source of truth for all business data.            │
│   What your business KNOWS as facts.                    │
│                                                         │
│   Person: name, email, phone, company, title, tags      │
│   Deal: name, amount, stage, close_date, health_score   │
│   Invoice: number, amount, due_date, status, line_items │
│   Task: title, assignee, due_date, status, project      │
│   Leave: person, dates, type, status                    │
│   Activity: type, timestamp, participants, entity_refs  │
│                                                         │
│   USED FOR: CRUD, filters, aggregations, reports,       │
│   pipeline math, invoice totals, everything exact.      │
│   EVERY business operation reads/writes this layer.     │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│   LAYER 2: SEMANTIC (pgvector — same database)          │
│   ─────────────────────────────────────────              │
│   Vector embeddings stored alongside structured data.   │
│   What your business can SEARCH by meaning.             │
│                                                         │
│   Email bodies → embedded as vectors                    │
│   Meeting notes/summaries → embedded as vectors         │
│   Contact profiles (bio + activity summary) → embedded  │
│   Activity summaries → embedded as vectors              │
│                                                         │
│   USED FOR: Semantic search by the AI layer.            │
│   "Find emails about budget concerns"                   │
│   "Contacts similar to our best customers"              │
│   "Meeting notes where delivery was discussed"          │
│                                                         │
│   KEY ADVANTAGE of pgvector over separate vector DB:    │
│   Same database = same transaction = always in sync.    │
│   Update a contact → update its embedding atomically.   │
│   Delete a contact → embedding deleted automatically.   │
│   JOIN structured + semantic in ONE SQL query:          │
│   "Fintech contacts (structured filter) similar to      │
│    our best customer profile (vector similarity)"       │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│   LAYER 3: DYNAMIC (JSON fields on structured entities) │
│   ─────────────────────────────────────────              │
│   Custom fields users define without schema changes.    │
│   What YOUR specific business tracks that others don't. │
│                                                         │
│   Person.custom_fields: {"industry": "fintech",         │
│                          "lead_source": "conference",   │
│                          "nps_score": 8}                │
│                                                         │
│   Deal.custom_fields:   {"competitor": "Acme CRM",     │
│                          "decision_maker": "VP Eng"}    │
│                                                         │
│   USED FOR: Per-org customization without migrations.   │
│   Users can add/rename fields from the UI.              │
│   AI reads these fields as part of context assembly.    │
│   Queryable via PostgreSQL JSON operators.              │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### How the Three Layers Work Together

Example — AI generating a daily briefing:

```
STEP 1: STRUCTURED QUERY (exact)
  "Get all active deals, sorted by health score"
  → SELECT * FROM deals WHERE stage NOT IN ('closed_won','closed_lost') 
    ORDER BY health_score ASC
  Result: 8 deals with exact amounts, stages, dates

STEP 2: STRUCTURED QUERY (exact)
  "Get overdue invoices"
  → SELECT * FROM invoices WHERE due_date < NOW() AND status = 'unpaid'
  Result: 2 invoices totaling $8,500

STEP 3: SEMANTIC QUERY (approximate, meaning-based)
  "For the lowest-health deal (TechCo), find recent interactions 
   that suggest risk"
  → Vector similarity search on activities linked to TechCo
    against concepts: "concern, competitor, delay, unhappy"
  Result: Email from 3 days ago — "we're also looking at other options"

STEP 4: DYNAMIC FIELDS (exact, user-defined)
  "What custom context exists for this deal?"
  → deal.custom_fields = {"competitor": "SalesCRM", "champion": "VP Eng"}

STEP 5: AI GENERATE (using ALL four results)
  "TechCo deal ($45K) is at risk — health score 34/100. 
   They mentioned evaluating competitors 3 days ago (SalesCRM specifically).
   No response to your last email (5 days). Champion is VP Eng.
   → Suggested action: Call the champion directly today."
```

Each layer contributes what it's good at:
- **Structured** → exact numbers, dates, statuses
- **Semantic** → meaning-based discovery in unstructured text
- **Dynamic** → user-specific context the schema doesn't anticipate
- **AI** → synthesizes all three into actionable insight

### The Rule

```
AI READS from all three layers (structured + semantic + dynamic).
AI WRITES to the STRUCTURED layer only (via Proposed Actions).
The structured layer is ALWAYS the source of truth.
Semantic embeddings are DERIVED from structured data (auto-updated on writes).
Dynamic fields are USER-CONTROLLED (AI reads them but doesn't modify them).
```

---

## Part 3: The Event System

### How Modules Talk to Each Other

Modules NEVER call each other directly. They communicate through events. This is the ERPNext/Frappe pattern, and it's the reason cross-module intelligence works.

```
MODULE A                    EVENT BUS                    MODULE B
                                                         
Deal closes ──────►  deal.stage_changed  ──────►  Accounts: create invoice
                     {deal_id, new_stage:          PM: create onboarding project
                      "closed_won",                Comms: notify team
                      amount, contact_id}          Analytics: update forecast
```

No module imports another module. The Accounts module doesn't know about the CRM module. It only knows: "when I receive a `deal.stage_changed` event where `new_stage = closed_won`, I create an invoice."

### Event Categories

```
ENTITY LIFECYCLE EVENTS (fired automatically on any entity change):
  entity.created        {entity_type, entity_id, data, source}
  entity.updated        {entity_type, entity_id, changes, source}
  entity.archived       {entity_type, entity_id}
  entity.restored       {entity_type, entity_id}

DOMAIN EVENTS (fired by module-specific logic):
  deal.stage_changed    {deal_id, old_stage, new_stage, changed_by}
  deal.won              {deal_id, amount, contact_id, org_id}
  deal.lost             {deal_id, reason, contact_id}
  invoice.created       {invoice_id, deal_id, amount, due_date}
  invoice.overdue       {invoice_id, days_overdue, amount, contact_id}
  invoice.paid          {invoice_id, amount, paid_at}
  leave.requested       {person_id, dates, type}
  leave.approved        {person_id, dates, approved_by}
  task.completed        {task_id, project_id, completed_by}
  task.overdue          {task_id, days_overdue, assigned_to}
  project.completed     {project_id, org_id}

SIGNAL EVENTS (external data arriving):
  email.received        {gmail_message_id, from, to, subject, body}
  email.sent            {gmail_message_id, to, subject}
  calendar.event_start  {event_id, title, attendees, start_time}
  calendar.event_end    {event_id, title, attendees, end_time}
  webhook.received      {source, payload}

AI EVENTS (AI system's outputs):
  ai.classified         {input_ref, classification, confidence}
  ai.extracted          {input_ref, entities, confidence}
  ai.suggestion_created {suggestion_id, type, target, proposed_action}
  ai.action_executed    {action_id, result, was_auto}
  ai.action_rejected    {action_id, rejected_by, reason}

SCHEDULED EVENTS (time-based):
  schedule.daily_briefing   {user_id, timezone}
  schedule.stale_check      {}
  schedule.sync_renewal     {user_id, provider}
  schedule.invoice_aging    {}
```

### Event Handlers (The Hook Registry)

Each module registers handlers for events it cares about. This is a configuration, not code coupling:

```
CRM MODULE HANDLERS:
  email.received           → classify email, extract entities, match/create contact
  calendar.event_end       → generate meeting summary, log activity
  ai.extracted             → create/update contact, detect deal signals
  schedule.stale_check     → find contacts with no activity >7 days

ACCOUNTS MODULE HANDLERS:
  deal.won                 → auto-generate invoice from deal data
  schedule.invoice_aging   → check for overdue invoices, emit invoice.overdue
  invoice.overdue          → create follow-up reminder
  invoice.paid             → update deal revenue, log activity

HRMS MODULE HANDLERS:
  entity.created {type: person, source: manual, tags: ["employee"]}
                           → set up employee record, create onboarding project
  leave.requested          → check balance, route for approval
  leave.approved           → block calendar, notify team, adjust project capacity

PM MODULE HANDLERS:
  deal.won                 → create project from template (if deal type has template)
  calendar.event_end       → extract action items as tasks
  ai.extracted {type: action_items} → create tasks, assign to mentioned people
  task.overdue             → escalate, notify assignee and project owner

COMMS MODULE HANDLERS:
  invoice.overdue          → draft payment reminder email
  deal.stage_changed       → notify deal owner
  leave.approved           → notify team members
  task.overdue             → notify assignee
  ai.suggestion_created    → push notification to user

ANALYTICS MODULE HANDLERS:
  * (all events)           → aggregate into time-series metrics
  schedule.daily_briefing  → generate cross-module briefing
```

### Why This Architecture Works

1. **Adding a new module** = registering new handlers. No existing code changes.
2. **Adding a new reaction** = registering one more handler on an existing event.
3. **Testing** = emit a fake event, check that the handler produces the right output.
4. **Debugging** = look at the event log, see exactly what happened and in what order.
5. **AI cross-module intelligence** = the AI layer can query the event stream as a "what happened" history across all modules.

---

## Part 4: The AI Processing Architecture

### Why Parallel Workers, Not Multi-Agent

A critical design decision. Rubl does NOT use multi-agent systems (CrewAI/AutoGen style) where LLM-powered agents have conversations with each other, debate, and negotiate. Instead, it uses **parallel workers sharing a single well-tested pipeline.**

The distinction:

```
MULTI-AGENT (what we DON'T do):
  "Classifier Agent" talks to "Extractor Agent" talks to "Planner Agent"
  → 5 agents × 85% accuracy = 44% end-to-end accuracy
  → 5 LLM calls per email (expensive, slow)
  → When it breaks, which agent broke? Hard to debug.
  → Agents can disagree, loop, or get stuck talking to each other.

PARALLEL WORKERS + SHARED PIPELINE (what we DO):
  Worker 1: Processing email #4521 → classify → extract → act
  Worker 2: Processing email #4522 → classify → extract → act (simultaneously)
  Worker 3: Generating briefing for User A (simultaneously)
  Worker 4: Generating briefing for User B (simultaneously)
  Worker 5: Processing calendar event (simultaneously)
  
  Many things running concurrently. All asynchronous. All in background.
  But each worker follows the SAME pipeline steps independently.
  No agents arguing with each other.
```

Why this is better for a business platform:

| | Multi-Agent | Parallel Workers + Pipeline |
|---|---|---|
| **Parallelism** | Agents talk in sequence (slow) | Workers run independently (fast) |
| **Accuracy** | Compounds: 85%^N | Isolated: each step is 85-95%, failures don't cascade |
| **Debugging** | "Which agent said what in which conversation?" | "Step 2 for email #4521 returned wrong entity" — exact |
| **Cost** | Every agent-to-agent message = LLM call | Only classify/extract/generate steps = LLM calls |
| **Failure** | One confused agent confuses the next | One bad classification doesn't affect other emails |

The event system + task queue gives us all the background async processing we need. Multiple workers process different events simultaneously. They just don't need to talk to each other through LLM calls.

### The Three AI Operations

AI in Rubl does exactly three things. Everything that looks more complex is a combination of these three:

```
OPERATION 1: CLASSIFY
  Input: unstructured data (email, message, transaction)
  Output: a label (sales_email, support_email, personal_email, expense, income)
  Model: Fast + cheap (Haiku)
  Confidence: 0.0-1.0
  
OPERATION 2: EXTRACT
  Input: unstructured data + classification result
  Output: structured fields (name, company, deal_amount, action_items, dates)
  Model: Smart + accurate (Sonnet)
  Confidence: per-field 0.0-1.0

OPERATION 3: GENERATE
  Input: structured data + context + instruction
  Output: text (email draft, briefing, summary, report, suggestion)
  Model: Smart (Sonnet)
  Confidence: not applicable (human always reviews generated text)
```

Every "AI-native" feature decomposes into one or more of these roles:

| Feature | Decomposition |
|---------|--------------|
| Auto-capture contacts from email | CLASSIFY (is this sales?) → EXTRACT (who is this person?) |
| Daily briefing | Query DB → GENERATE (briefing text from structured data) |
| Auto-create invoice | No AI needed — deterministic from deal data |
| Meeting summary | EXTRACT (key points, action items from transcript/notes) → GENERATE (summary) |
| Follow-up suggestion | Query DB (stale contacts) → GENERATE (draft email) |
| Expense categorization | CLASSIFY (category) → EXTRACT (amount, vendor, date) |
| Leave request via chat | EXTRACT (who, dates, type from natural language) |
| Task extraction from email | EXTRACT (action items, assignees, due dates) |
| "How's Q2 looking?" | CLASSIFY (query type) → Query DB → GENERATE (answer) |

### The AI Processing Unit (APU)

Every AI operation goes through a single processing pipeline. This is NOT a multi-agent system. It's a **single processing unit with routing** (inspired by Claude Code's deliberately simple single-threaded loop):

```
                    ┌─────────────────────────┐
                    │    AI PROCESSING UNIT    │
                    │                          │
INPUT ──────►       │  1. CONTEXT ASSEMBLY     │
(event +            │     ├─ Org settings      │
 entity data)       │     ├─ User preferences  │
                    │     ├─ Entity data        │
                    │     ├─ Related entities   │
                    │     ├─ Recent activities  │
                    │     └─ Correction history │
                    │                          │
                    │  2. OPERATION ROUTING     │
                    │     "What kind of AI      │
                    │      work is this?"       │
                    │     ├─ CLASSIFY path      │
                    │     ├─ EXTRACT path       │
                    │     └─ GENERATE path      │
                    │                          │
                    │  3. PROMPT ASSEMBLY       │
                    │     System prompt         │
                    │     + context             │
                    │     + operation-specific  │
                    │       instructions        │
                    │     + few-shot examples   │
                    │       (from corrections)  │
                    │                          │
                    │  4. LLM CALL             │
                    │     Model selected by     │
                    │     operation type:       │
                    │     CLASSIFY → Haiku      │
                    │     EXTRACT → Sonnet      │
                    │     GENERATE → Sonnet     │
                    │                          │
                    │  5. OUTPUT VALIDATION     │
                    │     ├─ Schema validation  │
                    │     ├─ Confidence scoring │
                    │     └─ Hallucination check│
                    │                          │
                    │  6. LOGGING              │
                    │     ├─ Input/output       │
                    │     ├─ Model + tokens     │
                    │     ├─ Cost              │
                    │     ├─ Latency           │
                    │     └─ Confidence        │
                    │                          │
          ◄─────── │  7. OUTPUT               │
OUTPUT              │     → Proposed Action     │
(proposed           │     → or Direct Result    │
 action)            └─────────────────────────┘
```

### How Multi-Step Processing Works

When processing requires multiple AI operations (e.g., an incoming email), it's modeled as a **sequential pipeline within a single worker**, not agents conversing:

```
SINGLE WORKER processing one email:

Step 1: CLASSIFY → {is_sales: true, confidence: 0.92}
Step 2: EXTRACT  → {contact: "Sarah Chen", company: "Acme", signals: ["pricing_discussion"]}
Step 3: Match/create contact (database, no AI)
Step 4: CLASSIFY → {deal_signal: "active_negotiation", confidence: 0.78}
Step 5: Match/create deal (database, no AI)
Step 6: Log activity (database, no AI)
Step 7: Embed email body for semantic search (embedding API call)

Each step is independent. If step 4 fails, steps 1-3 still completed and saved.
Meanwhile, OTHER WORKERS are processing other emails in parallel.
```

### The Full Execution Model

```
EVENT ARRIVES (email, calendar, user action, timer)
       │
       ▼
  TASK QUEUE (Redis + Celery)
       │
       ├──► Worker 1 ──► [classify → extract → match → log] ──► results + new events
       ├──► Worker 2 ──► [classify → extract → match → log] ──► results + new events
       ├──► Worker 3 ──► [gather data → generate briefing] ──► email + UI update
       ├──► Worker 4 ──► [query stale contacts → generate reminders] ──► proposed actions
       └──► Worker N ──► [...] ──► results
       
  All workers run the SAME pipeline code.
  All workers share the SAME prompt templates.
  All workers use the SAME context assembly engine.
  They process different events independently and in parallel.
  They do NOT talk to each other through LLM calls.
  
  Each worker reads from all three data layers:
    STRUCTURED (PostgreSQL) → exact business data
    SEMANTIC (pgvector)     → meaning-based search for context
    DYNAMIC (JSON fields)   → user-specific custom data
  
  Each worker writes Proposed Actions to the STRUCTURED layer.
```

---

## Part 5: The Action System — How AI Work Becomes Real

### The Proposed Action Pattern

The AI never directly mutates the database (except for logging). Instead, it creates **Proposed Actions** — objects that describe what SHOULD happen, pending execution.

```
PROPOSED ACTION:
├── id
├── type (create_contact | update_deal | send_email | create_invoice | create_task | ...)
├── source_event (what triggered this)
├── target_entity (what entity this affects)
├── payload (the actual data/changes)
├── confidence (from the AI processing)
├── reasoning (why the AI proposed this — for human review)
├── evidence[] (links to source data — "this was extracted from email #xyz")
├── autonomy_decision (auto_execute | needs_approval)
├── status (pending | approved | executed | rejected | failed | undone)
├── executed_at
├── executed_by (system | user_id)
├── undo_data (snapshot of previous state, for reversal)
└── created_at
```

### The Autonomy Engine

Every proposed action goes through the Autonomy Engine, which decides: execute automatically, or wait for human approval?

```
AUTONOMY DECISION TREE:

Is this action type in the user's "auto-approve" list?
├── YES → Is confidence above the user's threshold (default: 0.90)?
│         ├── YES → AUTO-EXECUTE
│         └── NO  → NEEDS APPROVAL (low confidence)
└── NO  → NEEDS APPROVAL (action type not auto-approved)

ADDITIONAL GUARDRAILS:
├── Does this action involve sending a message to someone external?
│   → ALWAYS NEEDS APPROVAL (until user explicitly enables auto-send)
├── Does this action involve money (invoice, payment)?
│   → ALWAYS NEEDS APPROVAL
├── Does this action delete or archive data?
│   → ALWAYS NEEDS APPROVAL
└── Has the user had more than 3 corrections on this action type today?
    → DOWNGRADE to NEEDS APPROVAL (AI is misbehaving today)
```

### Default Autonomy Levels (Day 1)

| Action Type | Default | Why |
|-------------|---------|-----|
| Log activity from email | AUTO | Low risk. Worst case: an extra activity record. Easy to delete. |
| Create contact from email | AUTO | Low risk if confidence >0.9. Contact can be merged/deleted. |
| Update contact fields | APPROVAL | Medium risk. Could overwrite correct data with wrong extraction. |
| Create deal | APPROVAL | Medium risk. False positive deals are annoying. |
| Update deal stage | APPROVAL | Medium risk. Wrong stage misleads pipeline view. |
| Send/draft email | APPROVAL | High risk. External communication. Always human-reviewed. |
| Create invoice | APPROVAL | High risk. Involves money. |
| Create task | AUTO (if from meeting extraction) | Low risk. Extra task can be dismissed. |
| Payment reminder | APPROVAL | High risk. External, involves money. |
| Leave approval | APPROVAL | Medium risk. Affects real people's schedules. |

### The Trust Escalation Model

Over time, as the AI proves itself, users can increase automation:

```
WEEK 1:   AI proposes → Human reviews everything → Human approves/rejects
MONTH 1:  AI auto-executes low-risk → Human reviews medium/high-risk
MONTH 3:  AI auto-executes low+medium → Human reviews high-risk only
MONTH 6:  AI auto-executes most things → Human reviews external comms + money
```

This isn't automatic. The user explicitly unlocks each level in settings:
- "Auto-create contacts from email" → toggle ON
- "Auto-log all email activities" → toggle ON
- "Auto-send follow-up reminders" → toggle ON (with template review)

---

## Part 6: The Context Assembly Engine

### Why Context Assembly Is the Hardest Part

The quality of every AI output depends on the quality of its context. A daily briefing is only as good as the data assembled before the prompt is constructed. A follow-up draft is only useful if the AI knows the full conversation history.

### The Context Assembly Pipeline

For every AI operation, a context object is assembled:

```
CONTEXT ASSEMBLY (runs before every LLM call):

1. ORG CONTEXT (cached, refreshed hourly)
   ├─ Organization name, industry, size
   ├─ Custom fields schema (what custom fields exist)
   ├─ Pipeline stages and definitions
   ├─ Business rules (e.g., "follow up within 48 hours")
   └─ Module-specific settings

2. USER CONTEXT (cached, refreshed on login)
   ├─ User's role and permissions
   ├─ Communication style preferences
   ├─ Timezone
   ├─ Past corrections (last 50, most relevant to this operation)
   └─ Feature autonomy settings

3. ENTITY CONTEXT (fetched per-request)
   ├─ The primary entity (contact, deal, project, etc.)
   ├─ Related entities (org, deals, activities, tasks)
   ├─ Recent activities (last 20 for this entity)
   └─ Relationship graph (who else is connected)

4. OPERATION CONTEXT (static per operation type)
   ├─ System prompt for this operation
   ├─ Output schema (what structured output is expected)
   ├─ Few-shot examples (2-3 examples of correct output)
   └─ Correction examples (from user's past feedback on this operation type)

ASSEMBLED PROMPT = org_context + user_context + entity_context + operation_context + input_data
```

### Correction History as Learning

When a user corrects an AI output (edits a contact name, changes a deal stage, modifies a drafted email), the correction is stored:

```
CORRECTION:
├── operation_type (classify | extract | generate)
├── input_summary (hash + key features of the input)
├── ai_output (what the AI said)
├── user_correction (what the user changed it to)
├── correction_type (field_value | classification | tone | content)
└── created_at
```

On future operations of the same type, the **most relevant corrections** are injected into the prompt as few-shot examples:

```
"In the past, when processing similar emails, the user corrected:
- AI said company was 'Acme Inc', user changed to 'Acme Corporation'
- AI classified as 'sales_email', user changed to 'support_email'
Apply these preferences to the current input."
```

This is not fine-tuning. It's **in-context learning from corrections**. Simple, effective, no training pipeline needed.

---

## Part 7: Cross-Module Workflows (The Flywheel in Detail)

### Workflow 1: Deal Won → Invoice + Project + Notification

```
TRIGGER: deal.stage_changed {new_stage: "closed_won"}

STEP 1: Accounts handler receives event
  ├─ Reads deal data: amount, contact, org, payment terms
  ├─ DETERMINISTIC: Creates invoice from deal template
  │   (no AI needed — amount, client, dates are all known)
  ├─ Sets invoice status: "draft"
  ├─ Creates PROPOSED ACTION: {type: "create_invoice", autonomy: "approval"}
  └─ Emits: invoice.created {invoice_id, deal_id, status: "draft"}

STEP 2: PM handler receives deal.won event
  ├─ Checks: does this deal type have a project template?
  ├─ If YES: creates project from template
  │   ├─ Tasks auto-created from template
  │   ├─ Assignees left blank (or default team)
  │   └─ Timeline set from deal close date
  ├─ Creates PROPOSED ACTION: {type: "create_project", autonomy: "approval"}
  └─ Emits: project.created {project_id, deal_id}

STEP 3: Comms handler receives deal.won event
  ├─ AI GENERATE: congratulations message to team (Slack/email)
  ├─ Creates PROPOSED ACTION: {type: "send_notification", autonomy: "auto"}
  └─ Sends internal notification (not external, so auto-approved)

STEP 4: Analytics handler receives all three events
  └─ Updates: revenue forecast, pipeline metrics, project workload

USER SEES:
  "Right Now" view shows:
  ├─ "Deal with Acme closed! 🎯"
  ├─ "Invoice for $25,000 ready for review" → [Review] [Send]
  └─ "Onboarding project created" → [View] [Customize]
```

### Workflow 2: Email Arrives → Contact + Activity + Follow-up

```
TRIGGER: email.received {from: sarah@acme.com, subject: "Re: Proposal", body: "..."}

STEP 1: Email sync stores raw email
  └─ Emits: email.received

STEP 2: CRM handler receives email.received
  ├─ AI CLASSIFY: is this sales-related? → Yes (0.94 confidence)
  ├─ AI EXTRACT: 
  │   ├─ contact: {name: "Sarah Chen", email: "sarah@acme.com", title: "VP Engineering", company: "Acme"}
  │   ├─ deal_signals: {mentioned_budget: true, asked_about_timeline: true, sentiment: "positive"}
  │   └─ action_items: [{action: "Send updated pricing", owner: "user", due: "this week"}]
  ├─ MATCH contact: sarah@acme.com → existing contact found
  ├─ PROPOSED ACTION: update contact title to "VP Engineering" (confidence: 0.87)
  │   → autonomy: APPROVAL (updating existing data)
  ├─ DETERMINISTIC: log email as activity on contact record
  │   → autonomy: AUTO (low risk)
  ├─ MATCH deal: find active deal with Acme → "Acme Enterprise Deal" found
  ├─ PROPOSED ACTION: update deal stage to "proposal_sent" based on email content
  │   → autonomy: APPROVAL (deal stage change)
  └─ Emits: ai.extracted {entities, action_items}

STEP 3: PM handler receives ai.extracted (has action_items)
  ├─ Creates task: "Send updated pricing to Acme" due this week
  ├─ PROPOSED ACTION: {type: "create_task", autonomy: "auto"} 
  └─ Assigns to user (they're the deal owner)

STEP 4: CRM handler checks follow-up state
  ├─ Sarah replied → clear any "no response" reminders for her
  └─ Set new reminder: if user doesn't send pricing in 3 days, remind

USER SEES (only if approval needed):
  "Right Now" view shows:
  ├─ "Sarah Chen (Acme) replied to your proposal — positive sentiment"
  ├─ "Update her title to VP Engineering?" → [Yes] [No]
  ├─ "Move Acme deal to Proposal stage?" → [Yes] [No] [Different stage]
  └─ "Task created: Send updated pricing by Friday" → [View]
```

### Workflow 3: Daily Briefing Generation

```
TRIGGER: schedule.daily_briefing {user_id, timezone} — fires at 7am user's TZ

STEP 1: Context Assembly gathers data across ALL modules

  CRM DATA:
  ├─ Active deals sorted by health score
  ├─ Deals with stage changes yesterday
  ├─ Contacts with no activity > 7 days (stale leads)
  ├─ Meetings scheduled for today (with attendees)
  └─ New contacts created yesterday (auto or manual)

  ACCOUNTS DATA:
  ├─ Invoices overdue
  ├─ Payments received yesterday
  ├─ Cash flow summary (current balance, expected in/out this week)
  └─ Upcoming invoice due dates

  PM DATA:
  ├─ Tasks due today
  ├─ Tasks overdue
  ├─ Project milestones this week
  └─ Tasks completed yesterday

  HRMS DATA:
  ├─ Team members on leave today/this week
  ├─ Pending leave requests to approve
  └─ Onboarding tasks due

STEP 2: AI GENERATE briefing from assembled data

  The prompt is NOT "write me a briefing." It's:
  "Given this structured data, produce a briefing in this exact JSON schema:
   {
     priority_actions: [{title, reason, action_type, entity_ref}],
     deals_update: {summary, attention_needed: []},
     money_update: {cash_position, overdue_invoices, expected_this_week},
     team_update: {on_leave, pending_approvals},
     tasks_update: {due_today, overdue},
     meetings_today: [{time, with, prep_notes}]
   }"

  The AI fills in the STRUCTURE, not freeform text.
  This makes it renderable in the UI as cards, not a wall of text.

STEP 3: Render and deliver
  ├─ Store structured briefing in database
  ├─ Render as email (HTML template filled with briefing data)
  ├─ Send via Gmail API
  └─ Render in "Right Now" view when user opens app
```

### Workflow 4: Natural Language Command Processing

```
USER TYPES: "Create an invoice for Acme for the website redesign project, $15,000, due in 30 days"

STEP 1: AI EXTRACT from natural language:
  {
    action: "create_invoice",
    client: "Acme",
    description: "Website redesign project",
    amount: 15000,
    due_date: "30 days from now",
    project_ref: "website redesign"  // attempt to match existing project
  }

STEP 2: Entity resolution (database, no AI):
  ├─ "Acme" → match Organization "Acme Corporation" (fuzzy match)
  ├─ "website redesign" → match Project "Acme Website Redesign" (if exists)
  └─ "30 days from now" → resolve to absolute date

STEP 3: Create PROPOSED ACTION:
  {
    type: "create_invoice",
    payload: {org: "Acme Corporation", amount: 15000, due: "2026-05-15", 
              description: "Website redesign project", project: "Acme Website Redesign"},
    autonomy: "approval"  // money involved
  }

STEP 4: Show confirmation to user:
  "Create invoice for Acme Corporation — $15,000 due May 15?
   Linked to: Acme Website Redesign project
   [Create] [Edit] [Cancel]"

STEP 5: User approves → invoice created → events emitted
```

---

## Part 8: The "Right Now" View — Where Human Control Lives

### The Approval Queue

The "Right Now" view is not a dashboard. It's the **human control surface** for the entire AI system. It shows:

```
RIGHT NOW (Today, April 15)

━━━ NEEDS YOUR APPROVAL ━━━
┌─────────────────────────────────────────────┐
│ 📧 Update Sarah Chen's title to "VP Eng"?  │
│    Source: extracted from email signature    │
│    Confidence: 87%                          │
│    [Approve] [Edit] [Dismiss]               │
├─────────────────────────────────────────────┤
│ 📊 Move Acme deal to "Proposal" stage?      │
│    Source: detected proposal discussion      │
│    Confidence: 78%                          │
│    [Approve] [Change Stage ▾] [Dismiss]     │
├─────────────────────────────────────────────┤
│ 💰 Invoice for Acme ready to send ($25,000) │
│    Auto-generated from closed deal          │
│    [Review & Send] [Edit] [Delete]          │
└─────────────────────────────────────────────┘

━━━ YOUR BRIEFING ━━━
┌─────────────────────────────────────────────┐
│ 3 deals need attention                      │
│ • Acme: positive momentum, send pricing     │
│ • TechCo: gone quiet (9 days), follow up?   │
│   → [Send AI-drafted follow-up]             │
│ • DataFlow: meeting today at 2pm            │
│   → [View prep notes]                       │
├─────────────────────────────────────────────┤
│ 💰 Cash: $42,300 | Due in: $15,000          │
│    2 invoices overdue ($8,500 total)         │
├─────────────────────────────────────────────┤
│ ✅ Tasks: 4 due today, 1 overdue            │
│ 👥 Team: Mike on leave until Thursday       │
└─────────────────────────────────────────────┘

━━━ AI ACTIVITY LOG (what the system did) ━━━
┌─────────────────────────────────────────────┐
│ ✓ Logged 12 emails as activities (auto)     │
│ ✓ Created 2 new contacts from emails (auto) │
│ ✓ Updated 3 contact records (auto)          │
│ ✓ Created task: "Send Acme pricing" (auto)  │
│ ⏳ 3 actions waiting for your approval       │
│                                              │
│ [View full AI activity log →]               │
└─────────────────────────────────────────────┘
```

This single view replaces checking 5 different apps every morning. The AI did the work overnight; you spend 2 minutes approving/adjusting, and you know the state of your business.

---

## Part 9: Module-Specific Architecture Details

### CRM Module — The Signal Processing Engine

```
INPUTS:
  ├─ Gmail API (emails)
  ├─ Google Calendar API (meetings)
  ├─ Manual input (chat, forms)
  └─ Imports (CSV, other CRMs)

PROCESSING:
  ├─ Email → CLASSIFY → EXTRACT → match/create Person + Organization
  ├─ Meeting → extract attendees → match/create contacts → generate prep/summary
  ├─ Deal detection → email signals + meeting frequency + org engagement score
  └─ Health scoring → activity recency + email velocity + sentiment + stage duration

OUTPUTS:
  ├─ Contacts (auto-populated)
  ├─ Deals (auto-detected or manually created)
  ├─ Pipeline view (auto-updated stages)
  ├─ Activity timeline (auto-logged)
  ├─ Follow-up reminders (stale lead detection)
  └─ Events: deal.*, contact.*, activity.*
```

### Accounts Module — The Money Tracker

```
INPUTS:
  ├─ deal.won events → auto-generate invoices
  ├─ Bank feed CSV/OFX import → transaction categorization
  ├─ Manual invoice creation (via chat or form)
  └─ Payment confirmations (manual marking or bank feed match)

PROCESSING:
  ├─ Invoice generation: deal data → invoice template → draft
  ├─ Expense categorization: CLASSIFY transaction descriptions
  ├─ SaaS detection: CLASSIFY recurring charges → flag subscriptions
  ├─ Payment matching: bank transaction ↔ invoice (deterministic matching on amount + date)
  └─ Cash flow calculation: deterministic math on known invoices + payments + recurrences

OUTPUTS:
  ├─ Invoices (with PDF generation)
  ├─ Expense records (categorized)
  ├─ SaaS subscription tracker (recurring charges identified)
  ├─ Cash flow summary (current balance, projected)
  ├─ Overdue alerts
  └─ Events: invoice.*, payment.*, expense.*
```

### HRMS Module — The People Manager

```
INPUTS:
  ├─ Employee creation (manual, person entity tagged as employee)
  ├─ Leave requests (chat: "I'm off Thursday" or form)
  ├─ Attendance (manual check-in or calendar-based inference)
  └─ Onboarding triggers (new employee created)

PROCESSING:
  ├─ Leave management: EXTRACT dates + type from natural language, check balance, route approval
  ├─ Onboarding: DETERMINISTIC checklist from template, assigned to manager + new hire
  ├─ Attendance: calendar events as proxy (not surveillance — opt-in only)
  └─ Team capacity: leave calendar + task load = available capacity

OUTPUTS:
  ├─ Employee directory
  ├─ Leave balances and calendar
  ├─ Onboarding progress
  ├─ Team availability view
  └─ Events: leave.*, employee.*

NOTE: Payroll is OUT. Integrate with Deel/Gusto/local provider API.
```

### PM Module — The Work Organizer

```
INPUTS:
  ├─ ai.extracted {action_items} from meetings/emails → auto-create tasks
  ├─ deal.won → create project from template
  ├─ Manual task/project creation (chat or form)
  └─ Status updates (task completion, drag-and-drop)

PROCESSING:
  ├─ Task extraction: EXTRACT action items from meeting summaries/emails
  ├─ Assignment: DETERMINISTIC based on project membership (or user specifies)
  ├─ Sprint planning: GENERATE suggested sprint scope based on velocity + backlog
  ├─ Status reporting: GENERATE project status from task completion data
  └─ Overdue detection: DETERMINISTIC cron check

OUTPUTS:
  ├─ Projects with task lists
  ├─ Kanban boards (per project or personal)
  ├─ Sprint/milestone tracking
  ├─ Workload view (who has how many tasks)
  └─ Events: task.*, project.*
```

### Analytics Module — The Synthesizer

```
INPUTS:
  ├─ ALL events from ALL modules (event stream consumer)
  └─ Natural language queries from users

PROCESSING:
  ├─ Metric aggregation: DETERMINISTIC event counting/summing into time-series
  ├─ Briefing generation: GENERATE from cross-module data (see Workflow 3)
  ├─ Query answering: EXTRACT intent → generate DB query → execute → GENERATE answer
  └─ Anomaly detection: DETERMINISTIC statistical deviation checks on key metrics

OUTPUTS:
  ├─ Dashboard (pre-built widgets per module)
  ├─ Daily/weekly briefing
  ├─ Natural language query responses
  ├─ Alerts on anomalies (revenue drop, activity spike, etc.)
  └─ Reports (generated on demand)
```

### Communications Module — The Unified Inbox

```
INPUTS:
  ├─ Gmail API (inbound + outbound emails)
  ├─ User-initiated messages (drafts, replies)
  └─ System-generated messages (notifications, reminders)
  [FUTURE: WhatsApp Business API, SMS via Twilio]

PROCESSING:
  ├─ Email sync: continuous Gmail polling/webhook
  ├─ Threading: group messages by conversation thread
  ├─ Classification: CLASSIFY each message by module relevance
  ├─ Auto-logging: log to relevant entity (contact, deal, project)
  ├─ Draft generation: GENERATE replies/follow-ups with context
  └─ Send: via Gmail API (user's own email address)

OUTPUTS:
  ├─ Unified inbox view (all conversations)
  ├─ Per-entity conversation threads
  ├─ Draft emails for review
  ├─ Sent email tracking
  └─ Events: email.received, email.sent
```

---

## Part 10: How It All Holds Together — The Execution Model

### The Complete Request Lifecycle

```
SIGNAL ARRIVES (email, user action, timer, webhook)
       │
       ▼
  ┌─────────┐
  │ EVENT   │  Event is created with type + payload
  │ EMITTER │  Event is persisted to event log
  └────┬────┘
       │
       ▼
  ┌─────────┐
  │ EVENT   │  Look up registered handlers for this event type
  │ ROUTER  │  Fan out to all matching handlers
  └────┬────┘
       │
       ├──────────────────┬──────────────────┐
       ▼                  ▼                  ▼
  ┌─────────┐       ┌─────────┐       ┌─────────┐
  │HANDLER A│       │HANDLER B│       │HANDLER C│
  │(CRM)    │       │(Accounts│       │(PM)     │
  └────┬────┘       └────┬────┘       └────┬────┘
       │                  │                  │
       ▼                  ▼                  ▼
  Needs AI?          Needs AI?          Needs AI?
  ├─ YES ──► APU     ├─ NO (deterministic)  ├─ YES ──► APU
  │          │       │          │            │          │
  │    ┌─────▼────┐  │    ┌─────▼────┐      │    ┌─────▼────┐
  │    │PROPOSED  │  │    │DIRECT    │      │    │PROPOSED  │
  │    │ACTION    │  │    │MUTATION  │      │    │ACTION    │
  │    └─────┬────┘  │    └─────┬────┘      │    └─────┬────┘
  │          │       │          │            │          │
  │          ▼       │          ▼            │          ▼
  │    ┌─────────┐   │    ┌─────────┐       │    ┌─────────┐
  │    │AUTONOMY │   │    │DATABASE │       │    │AUTONOMY │
  │    │ENGINE   │   │    │WRITE    │       │    │ENGINE   │
  │    └────┬────┘   │    └────┬────┘       │    └────┬────┘
  │         │        │         │            │         │
  │    Auto?│Approve?│         │            │    Auto?│Approve?
  │    ┌────┴────┐   │         │            │    ┌────┴────┐
  │    ▼         ▼   │         │            │    ▼         ▼
  │ EXECUTE   QUEUE  │         │            │ EXECUTE   QUEUE
  │    │     for UI  │         │            │    │     for UI
  │    ▼              │         │            │    ▼
  │ DATABASE          │         │            │ DATABASE
  │ WRITE             │         │            │ WRITE
  │    │              │         │            │    │
  └────┼──────────────┼─────────┼────────────┼────┘
       │              │         │            │
       ▼              ▼         ▼            ▼
  ┌─────────────────────────────────────────────┐
  │              NEW EVENTS EMITTED             │
  │     (the cycle continues if needed)         │
  └─────────────────────────────────────────────┘
```

### What Makes This Practical

1. **Most work is Level 1 (no AI).** Invoice creation, leave calendar blocking, task status updates, notification sending — these are all deterministic code. Fast, cheap, reliable.

2. **AI is used surgically.** Only for classification, extraction, and generation — the three things AI is actually good at. Not for business logic, not for data modeling, not for workflow routing.

3. **Every AI output is a proposal, not a fact.** The system never presents AI-generated data as truth. It always shows the source, confidence, and option to correct.

4. **The event system is the integration layer.** Adding a new module or a new cross-module behavior is adding a handler, not rewriting existing code.

5. **The whole thing degrades gracefully.** If the AI API goes down, the system still works — you just lose auto-capture, briefings, and drafting. CRUD still works. Events still fire. Deterministic workflows still run.

---

## Part 11: What "AI-First" Actually Means for the User

The user never thinks about "modules." They think about their business. The AI layer translates between human intent and system operations:

```
USER SAYS:              SYSTEM DOES:                    MODULES INVOLVED:
─────────────────────   ─────────────────────────────   ────────────────────
"What's happening?"     Generate daily briefing          All modules
"Follow up with Sarah"  Draft email with full context    CRM + Comms
"I'm off Thursday"      Create leave request             HRMS
"Invoice Acme $15K"     Create invoice, link to deal     Accounts + CRM
"What do I owe?"        Sum outstanding invoices         Accounts
"Add a task: call Mike" Create task, link to contact     PM + CRM
"How's the pipeline?"   Query deals, generate summary    CRM + Analytics
"Send the proposal"     Find draft, confirm, send        Comms + CRM
```

The user doesn't navigate to the "Accounts" module to create an invoice. They just say what they need. The AI routes to the right module, assembles context, and either does it or asks for confirmation.

**THAT is what AI-first means.** Not "AI features bolted on." The AI IS the interface. The modules are the engine underneath.

---

## Summary: The Six Architectural Pillars

| # | Pillar | What It Is |
|---|--------|-----------|
| 1 | **Unified Entity Model** | Six core entities shared across all modules. One Person, not "contact in CRM + employee in HRMS + assignee in PM." |
| 2 | **Three-Layer Data Model** | Structured (PostgreSQL columns) for exact business data + Semantic (pgvector embeddings) for meaning-based search + Dynamic (JSON fields) for user-defined custom fields. All in one database. AI reads all three, writes to structured only. |
| 3 | **Event-Driven Module Communication** | Modules never call each other. They emit and subscribe to events. Adding a new module = registering handlers. |
| 4 | **Parallel Workers + Shared Pipeline** | Not multi-agent. Many workers process events concurrently in the background, each using the same pipeline (classify → extract → generate). Workers don't talk to each other through LLM calls — they run independently on different events. |
| 5 | **Proposed Action + Autonomy Engine** | AI never directly mutates data. It proposes actions. The autonomy engine decides: auto-execute or queue for approval. Trust escalates over time as the user unlocks more automation. |
| 6 | **Context Assembly Engine** | Every AI call is preceded by context assembly from all three data layers: structured (exact data) + semantic (related context via similarity) + dynamic (custom fields) + org settings + user corrections. Quality in = quality out. |
