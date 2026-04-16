# Rubl: Redefining CRM as an Agent-First Revenue Platform

> **Date:** March 2026
> **Purpose:** Complete product vision for Rubl — where every revenue team member gets a specialized AI agent, CRM runs itself, and managers get unprecedented visibility
> **Sources:** 100+ articles, Gartner/Forrester/McKinsey reports, competitive analysis, CRM task taxonomy (200+ tasks across 7 roles), AI agent product landscape

---

## The Big Idea

**CRM today is a database that humans operate. Rubl is a team of AI agents that humans supervise.**

Instead of a tool where people enter data and pull reports, Rubl gives every person on the revenue team their own specialized AI agent — an agent that knows their job, does their busywork, and gets smarter over time. The manager doesn't manage a CRM. The manager manages a fleet of AI agents.

```
TODAY'S CRM:                          RUBL:
┌─────────────┐                       ┌─────────────────────────┐
│  DATABASE   │                       │   AGENT FLEET           │
│             │                       │                         │
│  Contacts   │ ← humans type →      │  SDR Agent (per SDR)    │ ← works autonomously
│  Deals      │ ← humans update →    │  AE Agent (per AE)      │ ← works autonomously
│  Activities │ ← humans log →       │  CS Agent (per CSM)     │ ← works autonomously
│  Reports    │ ← humans build →     │  Ops Agent (per org)    │ ← works autonomously
│             │                       │  Manager Agent (per mgr)│ ← works autonomously
│  Humans do  │                       │                         │
│  ALL work   │                       │  Humans SUPERVISE       │
└─────────────┘                       └─────────────────────────┘
```

---

## Part 1: Why This Works Now (And Didn't Before)

### The Market is Screaming for This

| Signal | Data Point |
|--------|-----------|
| CRM is fundamentally broken | 55% implementations fail, 76% data inaccurate, 37% staff fabricate data |
| Reps barely sell | 28% of time selling, 17% on data entry alone (1 full day/week) |
| AI agent market exploding | $7.84B (2025) → $52.62B (2030), 46.3% CAGR |
| Gartner prediction | 90% of B2B buying will be AI-agent intermediated by 2028 ($15T) |
| Gartner prediction | 60% of seller work executed via GenAI by 2028 |
| Incumbents can't adapt | Salesforce Agentforce: 58% success rate on simple tasks |
| a16z thesis | "Death of a Salesforce" — no incumbent is safe from AI-native reimagining |
| Buyers want it | 88% of orgs plan budget increases for agentic capabilities |

### What Changed Technologically

1. **LLM quality** — Claude Sonnet/Opus can now reliably extract entities, classify emails, draft communications, and reason about deals
2. **Cost collapse** — Token prices dropping 200x/year. Running a per-user agent costs $4-8/month, not $200
3. **Orchestration maturity** — Inngest, Temporal, LangGraph provide production-grade agent orchestration
4. **Observability** — Langfuse, Helicone enable per-user, per-agent cost tracking and audit trails
5. **MCP standard** — Model Context Protocol enables agents to interoperate across tools

### The Competitive Window

| Competitor | What They're Doing | Gap Rubl Fills |
|-----------|-------------------|----------------|
| **Salesforce Agentforce** | Bolting agents onto legacy. $125-500/user/mo | Built on broken architecture. Can't fix 100-field forms. 58% success rate. |
| **HubSpot Breeze** | Copilot + Agents + Intelligence | Still form-based at core. Agents are add-ons, not the foundation. |
| **Octolane** | Self-driving CRM (actions executed, not to-dos) | Early (200 customers). No multi-role agent fleet. No manager dashboard. |
| **Gong** | Revenue AI OS (conversation intelligence) | Not a CRM. Can't replace Salesforce. Captures calls, not full workflow. |
| **Clari** | Revenue orchestration + forecasting | Forecasting only. No auto-capture. No agent-per-role. |
| **11x/Artisan** | AI SDR (replace human SDRs) | SDR-only. No AE, CS, Ops, Manager agents. Point solution. |
| **Attio** | AI-native flexible CRM, semantic graph | Closest competitor. But no per-user agents, no manager agent dashboard. |

**Nobody has built a unified agent-per-role platform from scratch.** Everyone is either:
- Adding AI to a legacy CRM (Salesforce, HubSpot)
- Building a point-solution AI agent (11x for SDR, Gong for calls)
- Building a better database (Attio, Folk)

Rubl would be the first to say: **the CRM IS the agent fleet.**

---

## Part 2: The Complete Task Map — What Each Agent Does

### The 200+ Task Problem

Our research catalogued 200+ discrete tasks across 7 revenue roles. Here's the distribution:

| Role | Total Tasks | Data Entry | Analysis | Communication | Strategic |
|------|-----------|-----------|----------|---------------|-----------|
| SDR/BDR | ~30 | 35% | 15% | 45% | 5% |
| Sales Rep (AE) | ~45 | 25% | 20% | 35% | 20% |
| Sales Manager | ~30 | 10% | 30% | 30% | 30% |
| RevOps | ~45 | 30% | 30% | 10% | 30% |
| CSM | ~35 | 20% | 25% | 35% | 20% |
| Marketing | ~25 | 25% | 35% | 25% | 15% |
| Executive | ~20 | 5% | 30% | 25% | 40% |

**Key insight:** Data Entry and Analysis tasks are 85-95% automatable by AI. Communication tasks are 40-80% automatable (AI drafts, human reviews). Strategic tasks are only 20-40% automatable (AI informs, human decides).

This means **the AI agent handles the busywork and analysis, the human handles relationships and strategy.** Exactly the augmentation thesis from your earlier research.

---

### Agent 1: The SDR Agent ("Rubl Scout")

**Who it serves:** Each SDR/BDR gets their own Scout

**What it does autonomously:**

| Task Category | Specific Tasks | Autonomy Level |
|--------------|----------------|----------------|
| **Research** (90% automated) | Account research, contact discovery, ICP matching, trigger event monitoring, buying committee mapping | Full auto — runs continuously |
| **List Building** (90% automated) | Build prospect lists from intent data, enrich contacts (email, phone, LinkedIn), import to pipeline | Full auto — human reviews weekly |
| **Outreach Drafting** (75% automated) | Draft cold emails, personalize sequences, draft LinkedIn messages, prepare voicemail scripts | Auto-draft → SDR reviews + sends |
| **Sequence Management** (85% automated) | Multi-channel cadence orchestration, A/B testing, send timing optimization | Full auto — SDR overrides exceptions |
| **Lead Qualification** (70% automated) | Inbound lead scoring, BANT/MEDDIC pre-qualification, intent signal analysis | Auto-score → SDR validates high-value |
| **CRM Hygiene** (95% automated) | Activity logging, contact enrichment, dedup, email association, disposition coding | Full auto — zero SDR input |
| **Reporting** (95% automated) | Daily activity reports, conversion rates, sequence performance | Full auto — SDR reviews weekly |
| **Meeting Booking** (80% automated) | Calendar coordination, AE handoff notes, meeting confirmation | Auto-book → SDR confirms |

**What the SDR still does (the human 25%):**
- Discovery/qualification calls (human conversation)
- LinkedIn engagement that feels authentic (human touch)
- Complex prospect interactions (judgment calls)
- Relationship building at events

**Economics:**
- Human SDR fully loaded: $98K-$173K/year
- AI SDR agent cost: $6K-$12K/year (or $500-$1,000/month)
- Cost per lead: $262 (human) vs. $26-$39 (AI)
- **The SDR agent doesn't replace the SDR — it makes them 3-5x more productive**
- Or: 1 SDR + Agent = output of 3-5 SDRs without agents

---

### Agent 2: The AE Agent ("Rubl Closer")

**Who it serves:** Each Account Executive gets their own Closer

**What it does autonomously:**

| Task Category | Specific Tasks | Autonomy Level |
|--------------|----------------|----------------|
| **Data Capture** (95% automated) | Email auto-capture, meeting auto-log, call transcription, contact auto-create, activity timeline | Full auto — zero AE input |
| **Deal Intelligence** (75% automated) | Deal health scoring, stage inference, risk detection, stalled deal alerts, competitive mentions | Full auto → AE reviews alerts |
| **Communication Drafting** (80% automated) | Follow-up emails, proposal drafts, meeting prep briefs, meeting recap summaries | Auto-draft → AE reviews + sends |
| **Pipeline Management** (70% automated) | Stage updates, close date prediction, win probability, multi-threading suggestions | Auto-suggest → AE confirms |
| **Forecasting** (70% automated) | Weekly forecast auto-submission, gap-to-quota analysis, scenario modeling | Auto-generate → AE adjusts |
| **Research & Prep** (85% automated) | Pre-meeting research, attendee profiles, company news, competitive positioning | Full auto — delivered 30min before meetings |
| **Admin** (95% automated) | Expense reporting (receipt scan), contract generation, e-signature routing, CRM record updates | Full auto or auto-draft |

**What the AE still does (the human 30%):**
- Discovery calls and demos (human presence, improvisation)
- Relationship building (trust is human)
- Negotiation (reading power dynamics, knowing when to push)
- Deal strategy (multi-stakeholder navigation)
- Closing (executive presence, urgency, commitment)
- Complex objection handling (emotional intelligence)

**The "AI Wall" from your research applies directly:** Below $5K ACV, the agent handles nearly everything. $5K-$50K, the agent is a powerful co-pilot. Above $50K, the agent handles all busywork so the AE focuses 100% on the human parts.

---

### Agent 3: The CS Agent ("Rubl Guardian")

**Who it serves:** Each Customer Success Manager gets their own Guardian

**What it does autonomously:**

| Task Category | Specific Tasks | Autonomy Level |
|--------------|----------------|----------------|
| **Health Monitoring** (90% automated) | Product usage tracking, health score calculation, churn risk detection, sentiment analysis from support tickets | Full auto → CSM reviews alerts |
| **Onboarding** (60% automated) | Implementation project templates, milestone tracking, time-to-value monitoring, handoff documentation from sales | Auto-scaffold → CSM customizes |
| **Communication** (70% automated) | Check-in prep briefs, feature adoption campaigns, NPS/CSAT surveys, renewal reminders | Auto-draft → CSM reviews |
| **Renewal Management** (75% automated) | Renewal forecasting, 90/60/30 day cadence, contract prep, pricing recommendations | Auto-manage → CSM handles exceptions |
| **Expansion** (65% automated) | Upsell/cross-sell identification, whitespace analysis, usage pattern analysis | Auto-identify → CSM qualifies |
| **QBR Prep** (65% automated) | Data aggregation, slide drafting, ROI calculation, success story creation | Auto-draft → CSM refines + presents |
| **CRM Admin** (95% automated) | Record updates, activity logging, renewal pipeline, internal handoff docs | Full auto |

**What the CSM still does:**
- Relationship check-in calls (human empathy)
- Executive alignment and advocacy
- Save/retention plays for at-risk accounts
- Strategic success planning
- Internal advocacy (product, engineering)

**Key ChurnZero insight:** They now offer 14 specialized AI agents in a marketplace. The market is validating that CS needs multiple agents, not one chatbot.

---

### Agent 4: The Ops Agent ("Rubl Engine")

**Who it serves:** One per organization (shared by RevOps team)

**What it does autonomously:**

| Task Category | Specific Tasks | Autonomy Level |
|--------------|----------------|----------------|
| **Data Quality** (90% automated) | Auto-dedup, enrichment, normalization, stale data detection, field completion monitoring, data decay prevention | Full auto — continuous |
| **Lead Operations** (85% automated) | Lead routing, lead scoring model tuning, lifecycle management, SLA monitoring, lead recycling | Full auto → ops reviews rules monthly |
| **Pipeline Operations** (80% automated) | Deal velocity analysis, conversion funnel reporting, stage criteria enforcement | Full auto — auto-generated dashboards |
| **Territory & Quota** (60% automated) | Territory modeling, account mapping, quota tracking, commission calculation | Auto-model → ops reviews |
| **Reporting** (85% automated) | Dashboard creation, executive packages, ad hoc analysis, funnel reporting | Auto-generate → ops customizes |
| **Integration Management** (60% automated) | API monitoring, sync health checks, data flow validation | Auto-monitor → ops troubleshoots |
| **Process Enablement** (50% automated) | Adoption monitoring, playbook compliance, training content | Auto-track → ops intervenes |

**Gartner prediction: 75% of RevOps tasks will be AI-executed by 2028.** The Ops Agent is the most automatable because RevOps work is inherently systematic and rule-based.

---

### Agent 5: The Manager Agent ("Rubl Command")

**Who it serves:** Each Sales Manager/VP gets their own Command

**This is the killer differentiator. No other product has this.**

**What it does autonomously:**

| Task Category | Specific Tasks | Autonomy Level |
|--------------|----------------|----------------|
| **Pipeline Intelligence** (80% automated) | Pipeline health analysis, stalled deal flagging, coverage/velocity/conversion metrics, commit categorization | Full auto — daily briefing to manager |
| **Forecasting** (75% automated) | Forecast rollup (from all rep agents), accuracy tracking, gap-to-quota analysis, scenario modeling | Auto-generate → manager adjusts calls |
| **Coaching Prep** (70% automated) | 1:1 prep (per-rep performance summary, talking points, deal coaching suggestions), call scoring, skill gap analysis | Auto-generate → manager conducts 1:1 |
| **Team Performance** (85% automated) | Activity metrics, win/loss analysis, conversion analysis, rep productivity, competitive win rates | Full auto — weekly digest |
| **Agent Fleet Management** (NEW) | Monitor all rep agents: what they did, accuracy scores, correction rates, token costs, autonomy levels | Full auto — manager dashboard |
| **Strategic Prep** (60% automated) | QBR data aggregation + slide drafts, board reporting data, territory analysis | Auto-draft → manager presents |
| **Reporting** (90% automated) | All reports auto-generated from agent-captured data | Full auto |

**The Manager Agent's Unique Value — The Agent Fleet Dashboard:**

```
┌─────────────────────────────────────────────────────────────┐
│  RUBL COMMAND — Manager Dashboard                           │
│                                                             │
│  MY TEAM'S AGENTS (8 reps)                     Today       │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Rep      │ Agent Actions │ Auto │ Pending │ Accuracy│   │
│  │ Sarah K. │ 47 today      │ 41   │ 6       │ 94%    │   │
│  │ Mike T.  │ 38 today      │ 35   │ 3       │ 91%    │   │
│  │ Priya R. │ 52 today      │ 48   │ 4       │ 96%    │   │
│  │ James W. │ 12 today      │ 10   │ 2       │ 87% ⚠️ │   │
│  │ ...                                                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ⚠️ James's agent accuracy dropped below 90%               │
│  → 3 deal stage corrections this week                       │
│  → Recommended: Review agent's deal detection prompts       │
│                                                             │
│  TEAM METRICS (auto-captured, zero rep input)               │
│  Pipeline: $2.4M (+$180K this week)                         │
│  Forecast: $890K commit (83% confidence)                    │
│  At Risk: 2 deals ($120K) — agent flagged stalled activity  │
│  New Pipe: $340K created by rep agents this week            │
│                                                             │
│  AI COST CENTER                                             │
│  Team token usage: 4.2M tokens today ($12.60)               │
│  Per-rep avg: $1.58/day ($47/month) — under budget          │
│  Highest: Priya ($2.10/day) — heavy chat usage              │
│                                                             │
│  TODAY'S BRIEFING (auto-generated)                          │
│  "3 deals need attention. Sarah's Acme deal went silent     │
│   for 5 days — agent drafted a re-engagement email          │
│   (pending her approval). Mike's TechCorp deal stage        │
│   moved to Negotiation — agent detected contract            │
│   language in yesterday's email thread..."                   │
└─────────────────────────────────────────────────────────────┘
```

**This is unprecedented.** No manager in the world currently has real-time visibility into what their team's AI agents are doing, how accurate they are, and what they cost. This is the feature that sells to VPs and CROs.

---

### Agent 6: The Marketing Agent ("Rubl Studio" — Already Exists)

**Who it serves:** Marketing team members

Rubl Studio already handles: image generation, campaign management, brand kit, social publishing, performance tracking. The integration with the agent fleet adds:

- **CRM contact segments** for campaign targeting (from AE/SDR agents)
- **Campaign-to-deal attribution** (from AE agent deal data)
- **Briefing integration** (campaign metrics in manager's daily briefing)
- **ABM coordination** (target account intent from Ops agent)

---

## Part 3: The Product — What Rubl Becomes

### Product Identity

**Rubl is not a CRM. Rubl is a revenue team's AI workforce.**

```
OLD FRAMING:                    NEW FRAMING:
"AI-first CRM"                  "AI revenue team"
"Auto-capture tool"             "Agent fleet for revenue"
"Revenue intelligence"          "Every role gets an AI co-worker"

The CRM database still exists underneath.
But nobody interacts with it directly.
The agents read and write to it.
Humans interact with their agents.
```

### The 10 Properties of Rubl (from research synthesis)

| # | Property | What It Means |
|---|----------|---------------|
| 1 | **Zero manual data entry** | All data auto-captured from email, calendar, calls, Slack. Nobody types into a field. |
| 2 | **Agent-per-role** | Each person gets a specialized agent (Scout, Closer, Guardian, Engine, Command). |
| 3 | **Approval-based autonomy** | Agents execute routine tasks automatically. Complex tasks surface as one-click approvals. |
| 4 | **System of action, not record** | Users see "what to do next" not "what happened." Actions executed, not to-dos. |
| 5 | **Invisible by default** | No 100-field forms. No 20-tab navigation. Information surfaces only when relevant. |
| 6 | **Manager = fleet operator** | Managers manage their team's AI agents, not a database. See accuracy, cost, actions. |
| 7 | **Knowledge graph, not tables** | Relationships between contacts, deals, activities form a semantic graph AI can reason over. |
| 8 | **Cross-agent collaboration** | SDR Scout hands off to AE Closer. Closer coordinates with CS Guardian. All automatic. |
| 9 | **Per-user cost tracking** | Every token, every action, every dollar tracked per user, per agent, per task type. |
| 10 | **Trust escalation** | Week 1: agent suggests. Month 1: agent auto-handles routine. Month 6: agent runs autonomously. |

### Pricing Evolution (Aligned with Your 3-Phase Strategy)

| Phase | Timeline | What Ships | Pricing | Value Prop |
|-------|----------|-----------|---------|-----------|
| **Phase 1: Invisible CRM** | Months 1-4 | Auto-capture + daily briefing + pipeline | $79/user/mo | "Never touch a CRM again" |
| **Phase 2: Agent Fleet** | Months 5-9 | Per-role agents + drafting + coaching + manager dashboard | $299/user/mo | "1 rep = 5 reps" |
| **Phase 3: Autonomous Revenue** | Months 10+ | Full autonomy + AI SDR + multi-agent orchestration | $999/user/mo | "AI revenue team" |

**Unit economics at each phase:**

| Phase | Price/user/mo | AI cost/user/mo | Margin |
|-------|--------------|----------------|--------|
| Phase 1 | $79 | $4-8 | 90-95% |
| Phase 2 | $299 | $12-20 | 93-96% |
| Phase 3 | $999 | $30-50 | 95-97% |

Note: Margins improve at higher tiers because the agent infrastructure is shared — you're not running separate processes per user. The incremental cost of more agent actions is just more API calls.

---

## Part 4: Multi-Agent Orchestration — How Agents Work Together

The real magic is when agents collaborate across roles:

### Handoff Flows

```
INBOUND LEAD FLOW:
  Marketing → SDR Scout → AE Closer → CS Guardian

  1. Marketing captures lead from website/campaign
  2. Ops Engine routes lead based on territory/scoring
  3. SDR Scout researches + enriches + begins outreach
  4. SDR Scout qualifies → books meeting for AE
  5. SDR Scout generates handoff brief → AE Closer picks up
  6. AE Closer runs deal through pipeline (auto-capture all)
  7. AE Closer closes deal → generates CS handoff
  8. CS Guardian begins onboarding (with full deal history)
  9. Manager Command sees entire flow in dashboard

  ZERO manual data entry at any step.
  EVERY handoff includes auto-generated context.
  EVERY agent action logged to audit trail.
```

```
DEAL RISK FLOW (cross-agent):
  1. AE Closer detects: prospect hasn't responded in 7 days
  2. AE Closer checks: no meetings scheduled, email velocity declining
  3. AE Closer alerts: deal health score drops from 78 → 52
  4. Manager Command receives: "Acme deal at risk" in morning briefing
  5. Manager Command suggests: "Consider executive sponsor intro"
  6. AE Closer drafts: re-engagement email with new value angle
  7. SDR Scout runs: LinkedIn engagement on other stakeholders
  8. All actions logged. Manager sees full picture.
```

```
RENEWAL RISK FLOW:
  1. CS Guardian detects: product usage dropped 40% last month
  2. CS Guardian checks: NPS score declined from 8 → 5
  3. CS Guardian alerts: churn risk score elevated
  4. CS Guardian drafts: check-in email with relevant resources
  5. Manager Command receives: "$45K renewal at risk" alert
  6. AE Closer notified: expansion opportunity paused
  7. All agents coordinate: save play initiated
```

---

## Part 5: Will This Work? Honest Assessment

### Evidence It Works

| Evidence | Data |
|----------|------|
| AI SDR products are generating real revenue | 11x ($5-10K/mo), Artisan ($2.4-7.2K/mo), market growing rapidly |
| Hybrid AI+human outperforms both | 43% higher win rates in hybrid models (Landbase research) |
| Enterprise adoption is real | 79% of orgs use AI agents, 82% in production/pilot (Cleanlab) |
| Unit economics are proven | AI SDR payback: 3.2 months vs. 8.7 months for human SDR |
| Customers will pay for agents | Salesforce Agentforce at $125/user/mo, Warmly at $10-25K/yr per agent module |
| Auto-capture creates trust | People.ai: 67% reduction in manual CRM updates. Users love it. |
| Multi-agent coordination works | Landbase reports 7x higher conversion rates with 5-agent model |

### Risks and Honest Concerns

| Risk | Severity | Your Mitigation |
|------|----------|----------------|
| **40% of agentic AI projects get canceled** (Gartner) | HIGH | Start with Phase 1 (auto-capture), which is proven. Don't oversell autonomy. Build trust incrementally. |
| **85% accuracy-per-step problem** | HIGH | 5 steps at 85% each = 44% end-to-end success. Mitigation: human-in-the-loop at critical steps. Approval-based autonomy. |
| **AI SDR conversion is lower than human** (15% vs 25%) | MEDIUM | Don't sell "replace your SDR." Sell "make your SDR 3-5x more productive." The augmentation play. |
| **Only 23% of orgs have scaled past pilot** | MEDIUM | 5-minute onboarding. Immediate value from auto-capture. Don't require org-wide commitment. |
| **Market confusion ("what IS this?")** | MEDIUM | Don't call it CRM. Don't call it AI agents. Call it "your AI sales team." Show the result, not the tech. |
| **Enterprise security/compliance concerns** | HIGH | SOC 2 roadmap. Data encryption. Per-org isolation. Approval workflows. Audit trails. |
| **Per-user agents = more complexity** | MEDIUM | Shared runtime + isolated state (not separate processes). Already architected in your previous plan. |

### The Honest Probability Assessment (Updated from Your Previous Research)

| Outcome | Probability | Notes |
|---------|------------|-------|
| Building the product (technically) | 80-85% | You already have 80% of the CRM. Agent layer is the main new work. |
| Getting 10 paying customers | 55-65% | Phase 1 (auto-capture) is proven demand. Per-role agents are differentiator. |
| Achieving product-market fit | 25-35% | Same as your previous estimate. Agent fleet is bigger bet but bigger reward. |
| Building $10M ARR | 15-20% | Per-role pricing ($299-999) means fewer customers needed. |
| Building $100M ARR | 5-10% | Agent-first positioning in $52B market. Possible but hard. |

---

## Part 6: What to Build vs. What Exists

### Your Current Assets

| Asset | Status | Agent Fleet Relevance |
|-------|--------|----------------------|
| Django CRM backend | Complete | Becomes the database layer agents read/write |
| React frontend + pipeline | Complete | Becomes the human interface for reviewing agent actions |
| AI chat (15+ tools) | Complete | Becomes the seed for AE Closer conversational agent |
| Gmail integration (send) | Partial | Needs read + push notifications for auto-capture |
| HubSpot sync | Complete | Data migration path from competitor |
| Rubl Studio (Next.js) | Complete | IS the Marketing Agent already |
| Daily briefing UI | Scaffolded | Core delivery mechanism for all agent outputs |
| Inngest (planned) | Not started | Agent orchestration engine — critical |

### What Must Be Built

| Component | Priority | Effort |
|-----------|----------|--------|
| Agent Profile system (per-user state) | Phase 0 | 1-2 weeks |
| Gmail read + auto-capture pipeline | Phase 1 | 3-4 weeks |
| Extract Agent (classify + entity extraction) | Phase 1 | 2-3 weeks |
| Auto-contact creation + dedup | Phase 1 | 2 weeks |
| Daily briefing generation | Phase 1 | 2 weeks |
| Agent action audit trail | Phase 1 | 1-2 weeks |
| Langfuse integration (per-user tracking) | Phase 1 | 1 week |
| Manager dashboard (agent fleet view) | Phase 2 | 3-4 weeks |
| AI email drafting (AE Closer) | Phase 2 | 2-3 weeks |
| Deal health scoring | Phase 2 | 2-3 weeks |
| SDR Scout agent (research + outreach drafting) | Phase 2 | 4-6 weeks |
| CS Guardian agent (health + renewal) | Phase 3 | 4-6 weeks |
| Showcase (AI demos) | Phase 3 | 8-10 weeks |
| Cross-agent handoff orchestration | Phase 3 | 3-4 weeks |

---

## Summary: The One-Liner Evolution

**Phase 1:** *"The CRM that builds itself from your email."*

**Phase 2:** *"Every sales rep gets an AI co-worker. Every manager gets a command center."*

**Phase 3:** *"Your AI revenue team — agents that prospect, sell, support, and report — while humans close deals and build relationships."*

---

## Appendix: Key Research Sources

- a16z "Death of a Salesforce" thesis
- Gartner: 40% enterprise apps will feature AI agents by 2026; 90% B2B buying agent-intermediated by 2028
- Gong Revenue AI OS architecture
- Octolane self-driving CRM (YC-backed, 200 customers)
- Aurasell AI-Native GTM OS ($30M seed)
- Clari: 30+ AI agents, $450M ARR (with Salesloft merger)
- ChurnZero: 14 specialized CS AI agents
- Landbase: 5-agent model, 7x conversion improvement
- 11x, Artisan, AiSDR: AI SDR economics ($6-60K/yr vs $98-173K human)
- Attio: semantic graph CRM, $52M Series B
- McKinsey: AI increases leads 50%, reduces costs 60%
- Forrester: 3/4 firms attempting advanced agentic architectures independently will fail
- Full CRM task taxonomy: 200+ tasks across 7 roles (see CRM_TASK_TAXONOMY.md)
- AI role-based agents research (see ai-role-based-agents-research.md)
