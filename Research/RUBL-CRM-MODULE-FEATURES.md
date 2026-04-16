# Rubl CRM Module — Complete Feature Set

> **Date:** April 2026
> **Purpose:** Detailed feature list for Rubl's CRM module, organized by generation (traditional → modern → AI-native) and mapped to Rubl's AI-first architecture
> **Sources:** Salesforce, HubSpot, Zoho, Pipedrive, Attio, Folk, Clay, Close, Breakcold, Salesflare, Streak, Monday, Copper, Gong, Clari, People.ai, Salesforce Agentforce, HubSpot Breeze + existing Rubl research corpus

---

## The Three Generations of CRM Features

### Generation 1: Traditional (Salesforce, HubSpot, Zoho, Pipedrive)

Table stakes features that every CRM has. The question for Rubl isn't whether to include them — it's HOW (AI-native vs traditional).

#### Contact & Company Management

| Feature | Traditional Way | Rubl Way | Level |
|---------|----------------|----------|-------|
| Create contacts | Manual form entry | Auto-created from email/calendar | L2 (AI extract) |
| Contact fields (name, email, phone, title, company) | User types them | AI extracts from email signatures + enrichment | L2 |
| Company records | Manual creation | Auto-created when new domain detected in email | L2 |
| Duplicate detection | Manual merge or basic exact-match | Fuzzy matching (pg_trgm) on create, AI-suggested merges | L1+L2 |
| Contact lifecycle stages (lead, customer, etc.) | User manually changes | AI suggests based on activity patterns | L2 |
| Contact owner assignment | Manual or round-robin rule | Auto-assigned to person with most communication | L1 |
| Contact timeline / activity history | Manual logging | Auto-populated from email + calendar + meetings | L1 |
| Bulk edit / import | CSV upload + manual mapping | CSV upload + AI column mapping + enrichment | L2 |
| Tags / labels | Manual tagging | AI-suggested tags based on conversation content | L2 |
| Contact search | Keyword search | Keyword + semantic search ("find contacts worried about budget") | L1+L2 |
| Custom fields | Admin defines in settings | User creates via chat ("track NPS score for contacts") | L1 |
| Contact notes | User types notes manually | AI generates notes from email/meeting summaries | L2 |

#### Deal / Opportunity Management

| Feature | Traditional Way | Rubl Way | Level |
|---------|----------------|----------|-------|
| Create deals | Manual form | AI-detected from email signals OR manual/chat | L2 |
| Deal stages (pipeline) | User drags between stages | AI suggests stage changes based on conversation signals | L2 |
| Deal amount | User enters manually | AI extracts from proposals/emails when mentioned | L2 |
| Close date | User sets manually | AI infers from conversation ("by end of Q2") | L2 |
| Deal-contact association | User links manually | Auto-linked based on email participants | L1 |
| Deal-company association | User links manually | Auto-linked from contact's company | L1 |
| Multiple pipelines | Admin configures | Configurable, templated per deal type | L1 |
| Win/loss tracking | User marks won/lost | User confirms (+ AI captures reason from conversations) | L1+L2 |
| Deal health score | Doesn't exist in traditional | Signal-based: email velocity, response time, sentiment, days in stage, stakeholder count | L2 |
| Competitor tracking | Manual field entry | AI detects competitor mentions in conversations | L2 |
| Multi-threading visibility | Doesn't exist | Auto-maps all people involved in deal from email/calendar | L1+L2 |

#### Pipeline Management

| Feature | Traditional Way | Rubl Way | Level |
|---------|----------------|----------|-------|
| Kanban board view | Drag-and-drop cards | Same, but auto-populated and auto-updated | L1 |
| List view | Table with filters | Same + semantic search | L1 |
| Pipeline value totals | Sum per stage | Same + AI confidence-weighted forecast | L1+L2 |
| Stale deal alerts | Manual review or basic rules | Auto-detection: "no activity for 7+ days" | L1 |
| Stage duration tracking | Some CRMs track this | Built-in with "days in stage" on every card | L1 |
| Weighted pipeline | Stage probability × amount | Signal-based probability (not generic stage %) | L2 |

#### Activity Tracking

| Feature | Traditional Way | Rubl Way | Level |
|---------|----------------|----------|-------|
| Log calls | User manually logs | Voice note → AI transcribes + creates activity | L2 |
| Log meetings | User manually logs | Auto-logged from calendar with AI summary | L1+L2 |
| Log emails | BCC to CRM or manual | Auto-logged from Gmail API | L1 |
| Log notes | User types note | Chat input or voice note → AI structures | L2 |
| Activity types | Call, meeting, email, note | Same + invoice, payment, task completion (cross-module) | L1 |
| Activity reminders | User creates manually | AI generates based on stale contacts / promised follow-ups | L2 |

#### Email Integration

| Feature | Traditional Way | Rubl Way | Level |
|---------|----------------|----------|-------|
| Send emails from CRM | Compose in CRM UI | AI drafts → user reviews → send via Gmail API | L2 |
| Email tracking (opens, clicks) | Pixel tracking | Same | L1 |
| Email templates | User creates templates | AI generates templates from past successful emails | L2 |
| Email sequences / cadences | Multi-step automation | AI-generated cadences with auto-follow-up | L2+L3 |
| Bulk email | Built-in or integration | Available with AI personalization per recipient | L2 |
| Email-to-CRM logging | BCC or plugin | Automatic via Gmail API (read all) | L1 |
| Thread view | Basic threading | Full conversation thread linked to contact + deal | L1 |

#### Task Management (CRM-specific)

| Feature | Traditional Way | Rubl Way | Level |
|---------|----------------|----------|-------|
| Create tasks | Manual | AI extracts from emails/meetings + manual/chat | L2 |
| Due dates | User sets | AI infers from conversation ("by Friday") | L2 |
| Task reminders | Calendar/notification | Smart reminders based on urgency + deal health | L1 |
| Task-contact linking | Manual | Auto-linked to participants | L1 |
| Recurring tasks | Template-based | Template-based + AI-detected patterns | L1 |

#### Reporting & Analytics (CRM-specific)

| Feature | Traditional Way | Rubl Way | Level |
|---------|----------------|----------|-------|
| Pipeline report | Pre-built dashboard | Pre-built + natural language queries | L1+L2 |
| Activity report | Counts of calls/emails/meetings | Same + AI insights ("your response rate drops on Fridays") | L1+L2 |
| Win/loss analysis | Manual report building | AI-generated patterns from won vs lost deals | L2 |
| Forecasting | Stage-weighted sum | Signal-based with confidence range | L2 |
| Conversion funnel | Stage-to-stage conversion rates | Same + AI flagging bottleneck stages | L1+L2 |

#### Automation / Workflows

| Feature | Traditional Way | Rubl Way | Level |
|---------|----------------|----------|-------|
| If-then rules | No-code workflow builder | Same + AI-powered steps in workflows | L1+L2 |
| Lead routing | Round-robin or territory rules | Activity-based (assign to person with most context) | L1 |
| Stage change triggers | On stage change → send email, create task | Same + cross-module events (deal won → invoice) | L1 |
| Scheduled actions | Timer-based workflows | Celery beat + smart timing | L1 |

---

### Generation 2: Modern CRM Innovations (Attio, Folk, Clay, Close, Salesflare, Streak, Breakcold, Copper)

Features that new CRMs introduced that traditional CRMs don't have or do poorly.

#### Zero-Input / Auto-Capture

| Feature | Who Does It | Rubl Approach | Level |
|---------|------------|---------------|-------|
| Auto-create contacts from email | Salesflare, Copper | Gmail API → AI extract name/title/company from signature + body | L2 |
| Auto-create companies from email domain | Salesflare | Detect new domain → create org → basic enrichment | L1+L2 |
| Relationship strength scoring | Affinity, Attio | Recency + frequency + bidirectionality of communication | L1 |
| Suggested contacts ("you email these people but aren't in CRM") | Copper, Salesflare | Queue of untracked email participants | L1 |
| Auto-populate from email signatures | Salesflare | AI extract phone, title, company from signature block | L2 |
| Website visitor tracking | Salesflare, HubSpot | Defer to Phase 2 (requires tracking pixel) | - |
| Calendar meeting auto-logging | All modern CRMs | Calendar API → auto-create activity with attendees | L1 |

#### Flexible Data Model

| Feature | Who Does It | Rubl Approach | Level |
|---------|------------|---------------|-------|
| Custom objects (beyond contacts/deals) | Attio, Monday | Unified entity model supports custom entity types | L1 |
| Custom relationships between entities | Attio | Typed relationships are first-class | L1 |
| Multiple views (Kanban, table, timeline, calendar) | Monday, Attio | Same data, multiple views | L1 |
| Computed / formula fields | Attio, Monday | Stored computed fields + AI-generated fields | L1+L2 |

#### Contact Capture From Anywhere

| Feature | Who Does It | Rubl Approach | Level |
|---------|------------|---------------|-------|
| Browser extension to capture contacts from LinkedIn/web | Folk (folkX) | Phase 2 — browser extension | - |
| Social media feed inside CRM | Breakcold | Phase 2 — LinkedIn/Twitter feed integration | - |
| Engage with prospects' social posts from CRM | Breakcold | Phase 2 | - |
| Import from LinkedIn, Twitter, any webpage | Folk | Phase 2 (browser extension) | - |

#### Enrichment

| Feature | Who Does It | Rubl Approach | Level |
|---------|------------|---------------|-------|
| Auto-enrich contacts with public data | Clay, Clearbit, Apollo | Phase 1: basic (domain → company info). Phase 2: deep | L1 |
| Waterfall enrichment (multiple data sources) | Clay | Phase 2 — multi-provider enrichment | - |
| AI research agent (web research per contact) | Clay (Claygent), Attio | Phase 2 — Claude web search for contact/company research | L2 |
| Job change detection | Clay, LinkedIn | Phase 2 — periodic re-enrichment | - |
| Tech stack detection | Clearbit, Clay | Phase 2 | - |

#### CRM Inside Your Email

| Feature | Who Does It | Rubl Approach | Level |
|---------|------------|---------------|-------|
| CRM sidebar in Gmail | Streak, Copper, HubSpot | Phase 2 — browser extension with contact context | - |
| Pipeline inside Gmail | Streak | Not pursuing — Rubl is its own interface | - |
| Thread sharing with team | Streak | Phase 2 — shared conversation threads | - |

#### Built-In Communication Stack

| Feature | Who Does It | Rubl Approach | Level |
|---------|------------|---------------|-------|
| Built-in calling/VoIP | Close | Phase 3 — Twilio integration | - |
| Built-in SMS | Close | Phase 2 — Twilio SMS | - |
| Power/predictive dialer | Close | Not pursuing (not our ICP) | - |
| Call recording | Close, Gong | Phase 2 — meeting recording integration | - |

#### AI-Native Fields

| Feature | Who Does It | Rubl Approach | Level |
|---------|------------|---------------|-------|
| Magic Fields (AI-generated per-contact content) | Folk | "Personalized icebreaker", "company summary", "deal risk factors" auto-generated per record | L2 |
| AI actions inside automations | Attio | Workflow steps can include classify/extract/generate | L2 |
| AI-powered search (natural language) | Attio | "Show me contacts at fintech companies we haven't talked to in 30 days" | L2 |

---

### Generation 3: AI-Specific CRM Features (Gong, Clari, People.ai, Agentforce, Breeze)

AI-specific capabilities that emerged in 2024-2026.

#### Intelligence Features

| Feature | Who Does It | Rubl Approach | Priority |
|---------|------------|---------------|----------|
| Deal health scoring (signal-based) | Clari, Gong | Phase 1 — email velocity, response time, sentiment, stakeholder count, days in stage | High |
| Buying committee mapping | People.ai | Phase 2 — map all email/meeting participants per deal | Medium |
| Win/loss pattern analysis | Gong | Phase 2 — requires 50+ closed deals | Medium |
| Conversation intelligence (call analysis) | Gong, Chorus | Phase 2 — requires call recording | Medium |
| Churn risk detection | Gainsight, ChurnZero | Phase 1 basic (activity drop-off). Phase 2: product usage | High |
| Competitive intelligence from conversations | Gong | Phase 1 — AI detects competitor mentions in emails | Medium |

#### Communication AI

| Feature | Who Does It | Rubl Approach | Priority |
|---------|------------|---------------|----------|
| AI email drafting with CRM context | HubSpot Breeze, Salesforce | Phase 1 — Claude drafts using contact + deal + activity context | High |
| Meeting summarization | Gong, Fireflies | Phase 1 — AI summarizes from meeting notes/calendar | High |
| Follow-up recommendations | Multiple | Phase 1 — stale contact detection + AI-drafted follow-up | High |
| Real-time call coaching | Clari Copilot | Phase 3 — requires live call integration | Low |
| Sequence optimization | Outreach, Salesloft | Phase 2 — requires volume data | Low |

#### Forecasting & Analytics AI

| Feature | Who Does It | Rubl Approach | Priority |
|---------|------------|---------------|----------|
| Signal-based revenue forecasting | Clari, Aviso | Phase 1 basic. Phase 2: proper ML model | High |
| Natural language data querying | Salesforce, HubSpot | Phase 1 — "how many deals closing this month?" | High |
| Anomaly detection | Clari | Phase 2 — flag unusual patterns | Medium |
| Cross-conversation intelligence | Gong | Phase 2 — "top objections this quarter?" across all emails | Medium |

#### Autonomous Actions

| Feature | Who Does It | Rubl Approach | Priority |
|---------|------------|---------------|----------|
| AI SDR (auto-respond to inbound leads) | Agentforce, 11x | Phase 3 (L3 autonomy) | Low |
| Auto-send follow-ups after approval window | Emerging | Phase 2 (L3 autonomy) | Medium |
| Auto-data cleanup (merge dupes, normalize) | Validity, ZoomInfo | Phase 1 — AI-suggested merges, user approves | Medium |
| Smart lead routing | LeanData, Chili Piper | Phase 2 — assign based on communication history | Medium |

---

## Rubl CRM: Prioritized Feature List

### Phase 1 — MVP (Must Ship)

**The Core Loop (what makes Rubl, Rubl):**
1. Gmail read integration — auto-capture all emails
2. Google Calendar sync — auto-capture all meetings
3. AI email classification — sales vs not-sales
4. AI entity extraction — contacts, companies, deal signals from emails
5. Auto-create contacts + companies from email (with confidence badges)
6. Auto-log activities (emails + meetings on contact timelines)
7. Deal detection from email signals
8. Daily briefing — cross-module "Right Now" view
9. Follow-up intelligence — stale contact detection + AI-drafted follow-ups
10. Deal health scoring — signal-based, not gut-feel

**Standard CRM (enhanced by AI):**
11. Contact CRUD (with auto-populated fields)
12. Company CRUD (with auto-populated fields)
13. Deal CRUD with pipeline stages
14. Kanban pipeline view (auto-updated)
15. Activity timeline per contact/deal (auto-populated)
16. Task creation (manual + AI-extracted from emails)
17. Contact/deal search (keyword + semantic)
18. Basic pipeline report + forecast
19. Email drafting with CRM context (Claude generates, user reviews)
20. Custom fields (JSON-based, user-defined)

**Infrastructure:**
21. One-tap correction for AI-captured data
22. Confidence indicators on all AI-generated data
23. Source attribution ("captured from email on April 14")
24. AI activity log (what the system did in background)
25. Autonomy settings (toggle auto-create contacts, auto-log activities)

### Phase 2 — After Validation

26. Contact/company enrichment (basic web data)
27. Relationship strength scoring
28. Buying committee mapping (multi-threading visibility per deal)
29. Competitor mention detection
30. Browser extension for LinkedIn contact capture
31. Email sequences with AI personalization
32. Suggested contacts ("you email these people but they're not in CRM")
33. Win/loss pattern analysis (needs 50+ closed deals)
34. AI research per contact/company (web search)
35. Duplicate merge suggestions (AI-powered fuzzy matching)

### Phase 3 — Growth

36. Built-in SMS (Twilio)
37. Call recording integration
38. Conversation intelligence (cross-email analysis)
39. Autonomous follow-ups (L3 — auto-send after approval window)
40. AI SDR (auto-respond to inbound)
41. Real-time call coaching
42. Advanced forecasting (ML model, needs 6+ months of data)

---

## Key Design Decisions for Rubl CRM

1. **Gmail-first, not email-agnostic.** Start with Gmail API only. Outlook/Microsoft after PMF.
2. **Auto-capture is the product.** Without it, Rubl is just another CRM. With it, Rubl is magic.
3. **Confidence on everything AI creates.** Users see where data came from and how sure the AI is.
4. **Correction feeds learning.** Every user correction becomes a few-shot example for future operations.
5. **Cross-module events from day 1.** deal.won → triggers invoice creation (Accounts), project creation (PM), team notification (Comms).
6. **The "Right Now" view is the killer feature.** Not the pipeline. Not the contact list. The morning briefing with action cards.
7. **Don't call it a CRM.** Position as "AI sales copilot" or "revenue intelligence." The word CRM triggers negative reactions.
