# AI-First CRM: Decision Document

> **Purpose:** Answer every open strategic question so you walk away knowing exactly what to build, for whom, and how.
> **Date:** March 2026

---

## 1. Who Are We Building For?

**Decision: SaaS sales teams (5-50 reps), starting with startups and scale-ups.**

Why this vertical wins over the alternatives:

| Vertical | Pain Level | Tech Savvy | WTP | Deal Complexity | Verdict |
|----------|-----------|------------|-----|-----------------|---------|
| Recruiting agencies | High | Medium | High | Low | Good but niche ceiling |
| Real estate teams | High | Low | Medium | Low | Hard to reach, fragmented |
| **SaaS sales teams** | **Very High** | **Very High** | **Very High** | **Medium-High** | **Best fit** |
| Solo founders (1-5) | Medium | High | Low | Low | Can't monetize early |

SaaS sales teams because:
- They already live in digital tools (Gmail, Slack, Zoom, Gong) — auto-capture is immediately feasible
- They have measurable pipeline metrics — you can prove ROI in weeks, not months
- They hate Salesforce the most vocally — easiest to recruit early adopters
- They talk to each other — PLG/word-of-mouth spreads fast in this community
- Deal sizes justify $50-100/user/month pricing
- They expand: a 10-person team today is 50 next year. You grow with them.

**Ideal first customer:** Series A-C SaaS company, 5-30 AEs, currently on Salesforce or HubSpot, sales leader frustrated with data quality and rep adoption.

---

## 2. What Product Positioning?

**Decision: Option D (Hybrid) — Invisible CRM + AI Chief of Staff — but shipped in two phases.**

Phase 1 is the Invisible CRM (auto-capture). Phase 2 adds the Chief of Staff (coaching/intelligence). Here's why:

- **Auto-capture alone** solves the #1 pain (data entry) but doesn't give reps a reason to open the product daily
- **Coaching alone** fails if data is garbage — and it will be without auto-capture
- **Sequencing matters:** capture first, then intelligence on top of clean data
- The "Boring-Perfect CRM" has no moat. The "Anti-CRM" is too confusing to sell.

**Product name direction:** Don't call it a CRM. Call it a "revenue copilot" or "deal intelligence platform." The word CRM is toxic to reps.

---

## 3. What's the Core Interaction Model?

**Decision: Ambient capture + daily briefing + conversational interface.**

The rep's experience:

```
MORNING:
  Open app (or get Slack/email digest) ->
  See today's briefing:
    - 3 deals need attention (with why)
    - 2 follow-ups you forgot
    - 1 contact changed jobs
    - Prep notes for your 2pm call with Acme

DURING THE DAY:
  Rep does nothing. Emails, calls, meetings auto-logged.
  After a call -> AI summary appears, deal stage auto-updates.
  Quick voice note if needed: "Acme moving to legal review next week"

END OF DAY:
  Pipeline is current. Manager dashboard is accurate.
  Rep never opened a form or typed into a field.
```

The manager's experience:
```
  Dashboard is always current (because data is auto-captured)
  Forecast is signal-based (email velocity, meeting frequency, sentiment)
  No more chasing reps for updates
  Deal risk alerts surface automatically
```

**Key UX decisions:**
- No traditional table/record view as the primary interface. Timeline + briefing view instead.
- Records exist underneath, but reps interact through natural language and briefings
- Manager gets a traditional dashboard — but it's fed by AI-captured data, not rep-entered data
- Mobile-first for reps. Desktop-first for managers.

---

## 4. What's the MVP Scope?

**Decision: One integration, one AI loop, one vertical. Ship in 10-12 weeks.**

### MVP Feature Set (What's IN):

| Feature | Why It's In |
|---------|------------|
| Gmail integration (read + send tracking) | #1 channel for SaaS sales. Auto-captures emails, extracts contacts, detects deals. |
| Google Calendar sync | Auto-logs meetings, pulls attendee info, triggers post-meeting summaries |
| AI email/meeting summarization | After every interaction, AI writes the summary. Rep never types notes. |
| Auto-contact creation & enrichment | New contacts created from email/calendar. Basic enrichment (company, title, LinkedIn). |
| Deal detection & stage inference | AI identifies when a conversation is a "deal" and infers stage from language patterns |
| Daily briefing (email + in-app) | Morning digest: deals to focus on, follow-ups due, prep for today's meetings |
| Simple pipeline view | Visual pipeline for managers. Kanban board. Auto-populated. |
| Activity timeline per contact/deal | Every interaction logged automatically. Searchable. |
| Basic forecasting | Based on deal signals, not rep-entered probability % |

### What's OUT of MVP:

| Feature | Why It's Out |
|---------|-------------|
| Phone/call recording integration | Complex (Gong/Chorus partnerships needed). Phase 2. |
| Slack integration | Nice-to-have, not essential for proving thesis. Phase 2. |
| Outlook/Microsoft integration | Gmail first. Microsoft after PMF. |
| Advanced coaching / next-best-action | Need enough data first. Phase 2. |
| Custom objects/fields | Adds complexity. Keep it opinionated for now. |
| API / marketplace | Post-PMF. |
| Team collaboration features | Post-PMF. |
| Multi-language support | Post-PMF. |

### The 5-Minute Test:
1. User signs up (Google OAuth) — 30 seconds
2. Grants Gmail + Calendar access — 30 seconds
3. AI scans last 90 days of email, builds contact list + deal map — 3 minutes (background, user sees progress)
4. User sees their pipeline, auto-populated, with activity history — **value delivered**

No configuration. No field mapping. No CSV imports. No "admin setup." The product builds itself from your email.

---

## 5. What's the Tech Stack?

**Decision: Modern, fast, AI-native. Optimize for speed of iteration.**

| Layer | Choice | Why |
|-------|--------|-----|
| Frontend | Next.js + React | Fast iteration, SSR for SEO/marketing, huge ecosystem |
| UI | Tailwind + shadcn/ui | Ship fast, looks good, customizable |
| Backend | Next.js API routes + tRPC | Type-safe, fast development, one codebase |
| Database | PostgreSQL (via Supabase or Neon) | Relational data is CRM's core. Supabase adds auth + realtime. |
| AI/LLM | Claude API (Anthropic) | Best at structured extraction, summarization, reasoning. Use Haiku for speed-sensitive tasks, Sonnet/Opus for complex analysis. |
| Email integration | Google Gmail API (OAuth2) | Direct API, not IMAP. Full read/send capability. |
| Calendar | Google Calendar API | Meeting sync, attendee extraction |
| Enrichment | Clearbit/Apollo API (or People Data Labs) | Contact/company enrichment on auto-created contacts |
| Background jobs | Inngest or Trigger.dev | Event-driven job processing for email sync, AI processing |
| Search | PostgreSQL full-text (start) -> Typesense (scale) | Don't over-engineer search early |
| Hosting | Vercel (frontend) + Railway/Fly.io (backend jobs) | Fast deploys, good DX |
| Auth | Supabase Auth or Clerk | Google OAuth + team management |
| Monitoring | PostHog (analytics) + Sentry (errors) | Need to measure adoption obsessively |

**Why not [alternative]?**
- **Why not Python backend?** TypeScript end-to-end is faster for a small team. One language, one mental model.
- **Why not a vector DB?** You don't need one yet. PostgreSQL + pgvector handles embedding search if needed.
- **Why not fine-tuned models?** Premature. Prompt engineering + Claude API handles MVP extraction/summarization. Fine-tune only after you have enough data and a proven need.

---

## 6. How Does the AI Actually Work?

**Decision: Three AI loops running continuously.**

### Loop 1: Capture & Extract (runs on every new email/meeting)
```
New email arrives via Gmail webhook/sync
  -> Classify: is this sales-related? (fast classifier, Claude Haiku)
  -> If yes: extract entities (contact name, company, deal signals, action items, sentiment)
  -> Create/update contact record
  -> Create/update deal record if deal signals detected
  -> Link to activity timeline
  -> ~2-5 seconds per email
```

### Loop 2: Summarize & Synthesize (runs after meetings, end of day)
```
Meeting ends (calendar event passes)
  -> Pull all related emails + previous meeting notes for this contact/deal
  -> Generate meeting prep summary (before) or meeting recap (after)
  -> Update deal stage if language signals warrant it
  -> Flag risks or opportunities
  -> ~10-15 seconds per synthesis
```

### Loop 3: Brief & Recommend (runs daily, morning)
```
Daily at 7am user's timezone:
  -> Scan all active deals
  -> Identify: stalled deals, missed follow-ups, deals with momentum
  -> Score deals by signal strength (not gut feel)
  -> Generate daily briefing: "Here's what needs your attention"
  -> Deliver via email digest + in-app
```

**Cost estimate at scale:**
- 50 emails/day per rep x Claude Haiku = ~$0.15/rep/day
- 3 meetings/day per rep x Claude Sonnet = ~$0.30/rep/day
- Daily briefing x Claude Sonnet = ~$0.10/rep/day
- **Total: ~$0.55/rep/day = ~$17/rep/month in AI costs**
- At $79/rep/month pricing, that's healthy margin.

---

## 7. What's the Business Model?

**Decision: Per-seat SaaS, simple tiers, transparent pricing.**

| Tier | Price | For | Includes |
|------|-------|-----|----------|
| Starter | $49/user/month | Small teams (2-10) | Auto-capture, daily briefings, pipeline view, 1 email integration, basic enrichment |
| Growth | $79/user/month | Scaling teams (10-50) | Everything in Starter + advanced analytics, forecasting, API access, priority support |
| Enterprise | Custom | 50+ | Everything in Growth + SSO, custom integrations, dedicated support, SLA |

**Pricing principles:**
- No free tier (attracts wrong users, kills unit economics). Offer 14-day free trial instead.
- No feature gating on core value (auto-capture is in every tier)
- No per-contact pricing (punishes growth)
- No onboarding fees (the product onboards itself in 5 minutes)
- Annual discount: 20% off (2 months free)

**Revenue targets:**
- 10 teams x 10 users x $79 = $7,900 MRR at initial traction
- 100 teams x 15 users x $79 = $118,500 MRR at product-market fit
- Break-even: ~50 teams (including infrastructure + AI costs)

---

## 8. How Do We Get First Customers?

**Decision: Founder-led sales + community + content. No paid ads until PMF.**

### Channel 1: Direct Outreach (Weeks 1-8)
- Personally reach out to 100 SaaS sales leaders on LinkedIn
- Lead with the research: "55% of CRM implementations fail. We're building the fix."
- Offer free pilot (3 months) to first 10 teams in exchange for feedback + case study rights
- Target: people who publicly complain about Salesforce/HubSpot

### Channel 2: Content & Community (Ongoing)
- Publish the research findings (this doc, essentially) as a blog series
- "The State of CRM is Broken" — data-driven content gets shared
- Build in public on Twitter/LinkedIn — show the product being built
- Join SaaStr, RevGenius, Pavilion communities where sales leaders hang out

### Channel 3: Product-Led Signals (Post-Launch)
- When a rep's AI-generated email summary is forwarded to someone outside the org, include subtle branding
- "Pipeline powered by [Product]" in shared reports
- Invite collaborators (prospects at other companies can see shared deal rooms)

### What NOT to do:
- No paid ads until you have 10 paying customers and know your ICP
- No partnerships until you have PMF
- No sales team until you have a repeatable playbook

---

## 9. What's the Competitive Moat?

**Decision: Data network effects + workflow integration depth.**

| Moat Layer | How It Works |
|-----------|-------------|
| **Data compound effect** | The longer you use it, the smarter it gets. 6 months of email history = better deal predictions than any competitor on day 1. |
| **Integration depth** | Deep Gmail integration (not just read — understand context, relationships, deal signals). This is hard to replicate shallowly. |
| **Switching cost** | Your entire relationship history lives here. Moving means losing context. |
| **Network within org** | Once one team adopts, cross-team visibility creates pressure for others to join. |

What is NOT a moat:
- "We use AI" — everyone does
- "Better UI" — can be copied in months
- "More features" — feature wars are unwinnable

---

## 10. What Are the Biggest Risks and How Do We Mitigate?

| Risk | Severity | Mitigation |
|------|----------|------------|
| **Gmail API access revoked/restricted** | Critical | Build for multiple email providers from the start (architecture, not implementation). Stay compliant with Google's API policies. |
| **AI hallucinations in deal data** | High | Always show source (link to original email). Confidence scores on extracted data. Let users correct with one click. |
| **Privacy/security concerns** | High | SOC 2 compliance roadmap from day 1. Data encryption at rest + transit. Clear data policies. Enterprise buyers will ask. |
| **Incumbents copy features** | Medium | They will. But incumbents can't fix their architecture. Salesforce adding auto-capture doesn't fix their 100-field forms. Speed + focus is the advantage. |
| **AI costs spike** | Medium | Use cheapest model that works for each task (Haiku for classification, Sonnet for synthesis). Cache aggressively. Costs are trending down. |
| **Reps don't trust AI-captured data** | Medium | Show provenance for every data point. "This was captured from your email on March 5." Easy correction. Trust builds over time. |
| **Can't get to PMF before funding runs out** | High | Keep team tiny (2-3 people). MVP in 10-12 weeks. First pilots by week 14. Revenue by month 6. |

---

## 11. What's the Team?

**Decision: Start with 2-3 people. Hire only after PMF signals.**

| Role | Why |
|------|-----|
| **Founder/CEO** (you) | Product vision, customer development, sales, fundraising |
| **Full-stack engineer** | Build the product. Needs to be strong on backend (email APIs, data pipelines) and passable on frontend. |
| **AI/ML engineer** (can be same person or contractor) | Prompt engineering, extraction pipeline, summarization quality. Doesn't need to be a PhD — needs to be practical. |

Don't hire until you have:
- 10+ paying customers
- Evidence of PMF (usage retention, not just sign-ups)
- A clear bottleneck that only headcount solves

---

## 12. What's the Timeline?

| Week | Milestone |
|------|-----------|
| 1-2 | Architecture + Gmail API integration proof-of-concept |
| 3-4 | Email parsing + AI extraction pipeline working |
| 5-6 | Auto-contact creation + activity timeline |
| 7-8 | Deal detection + pipeline view |
| 9-10 | Daily briefing + basic enrichment |
| 11-12 | Polish, auth, onboarding flow, deploy |
| 13-14 | **Launch to 5-10 pilot teams** |
| 15-20 | Iterate based on pilot feedback |
| 21-24 | First paying customers. Validate pricing. |
| 25+ | Phase 2: Calendar deep integration, meeting summaries, coaching features |

---

## Decision Summary

| Question | Answer |
|----------|--------|
| Who's the customer? | SaaS sales teams, 5-50 reps, Series A-C |
| What positioning? | Invisible CRM + AI Chief of Staff (phased) |
| What's the interaction model? | Ambient capture + daily briefing + conversational |
| What's the MVP? | Gmail auto-capture + pipeline + daily briefings |
| Tech stack? | Next.js, PostgreSQL, Claude API, Google APIs |
| Business model? | $49-79/user/month SaaS |
| GTM? | Founder-led sales to 100 SaaS sales leaders |
| Moat? | Data network effects + integration depth |
| Team? | 2-3 people until PMF |
| Timeline to pilot? | 12-14 weeks |

---

## The One-Liner

**We auto-capture every sales interaction and turn it into a daily action plan — so reps sell more and never touch a CRM form again.**

---

## What To Do Tomorrow

1. Set up the repo and project structure
2. Get Gmail API OAuth working with a test account
3. Write the first email parsing prompt and test it against 50 real sales emails
4. Start reaching out to 10 SaaS sales leaders for problem interviews

The research phase is done. Build.
