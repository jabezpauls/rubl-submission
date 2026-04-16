# Rubl Analytics/Dashboard Module — Complete Feature Set

> **Date:** April 2026
> **Purpose:** Cross-module business intelligence for startup founders. Not a BI tool. Not a dashboard builder. An AI that tells you how your business is doing without you asking.
> **Sources:** Metabase, Looker Studio, Tableau, Power BI, HubSpot, Salesforce Einstein, Monday, Zoho Analytics, QuickBooks, Domo, ThoughtSpot, Databricks Genie, Digits, Puzzle + Rubl research corpus

---

## Design Principle

**The insight from research:** Traditional BI adoption among non-technical users is 30-40%. Dashboards that founders build on day one never get looked at again. The reports that actually get used are ones pushed to where people already are (email, Slack, morning briefing).

**Rubl's approach:** The Analytics module is NOT a separate tab full of charts. It's the intelligence layer woven into the daily briefing and natural language queries. The founder doesn't "go to analytics" — analytics comes to them.

**The bar:** A founder should know how their business is doing within 30 seconds of opening Rubl each morning, without clicking anything or building any dashboard.

**What makes this possible:** Because Rubl owns CRM + Accounts + HRMS + PM in one database, cross-module intelligence is trivial. "If we close 2 pipeline deals and hire 1 engineer next month, what happens to runway?" requires CRM + Accounts + HRMS data. In separate tools, this question takes a day to answer. In Rubl, it's one query.

---

## What Startup Founders (1-20 People) Actually Track

Research converges on 7 core metrics:

| Metric | What It Is | Source Module | Check Frequency |
|--------|-----------|---------------|-----------------|
| **Cash Balance & Runway** | Money in bank ÷ monthly burn | Accounts | Weekly |
| **Burn Rate** | Average monthly expenses (trailing 3 months) | Accounts | Monthly |
| **MRR / ARR** | Recurring revenue from subscriptions/invoices | Accounts (recurring invoices) | Monthly |
| **Pipeline Value** | Total value of active deals by stage | CRM | Weekly |
| **Revenue This Month** | Invoices paid this period | Accounts | Weekly |
| **Team Utilization** | How loaded is the team (tasks, projects) | PM + HRMS | Weekly |
| **Churn / Customer Health** | Who's at risk, who's growing | CRM + Accounts | Monthly |

Everything else (CAC, LTV, cohort analysis, NPS) matters eventually but not at <20 people with <50 customers.

---

## Feature Set

### 1. The Daily Briefing (The Core Feature)

This IS the analytics module for most users. Auto-generated every morning from ALL modules.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Auto-generated daily briefing | AI synthesizes data from CRM + Accounts + PM + HRMS into one morning summary | L2 |
| Briefing delivery: in-app | "Right Now" view shows the briefing when you open Rubl | L1 |
| Briefing delivery: email | Sent at 7am in user's timezone via Gmail | L1 |
| Briefing structure | Structured JSON (not freeform text): priority actions, deals update, money update, team update, tasks update, meetings today | L2 |
| Priority actions | Top 3-5 things that need attention today, ranked by urgency. AI decides what's most important. | L2 |
| Deals summary | Active deals, stage changes since yesterday, deals needing attention (stale, at risk) | L1+L2 |
| Money summary | Cash position, overdue invoices, expected payments this week, burn rate trend | L1 |
| Team summary | Who's off today, pending leave requests, team capacity | L1 |
| Tasks summary | Due today, overdue, project progress | L1 |
| Meetings today | Scheduled meetings with prep context (who you're meeting, deal/project context) | L1+L2 |
| Weekly digest | More detailed weekly version: week-over-week comparisons, trends, highlights | L2 |
| Briefing personalization | Over time, AI learns what the user cares about and surfaces more of that | L2 |

### 2. Pre-Built Dashboards

For users who want visual dashboards. Pre-built, not custom-configured.

| Dashboard | What It Shows | Source Modules | Level |
|-----------|-------------|----------------|-------|
| Business Overview | Cash balance, runway, burn rate, MRR, pipeline value, team size — the 30-second health check | All | L1 |
| Sales Pipeline | Deals by stage, pipeline value, win rate, deal velocity, stale deals | CRM | L1 |
| Financial Health | Revenue vs expenses, cash flow chart, AR aging, burn rate trend, runway projection | Accounts | L1 |
| Project Status | Active projects with progress, overdue tasks, team workload | PM | L1 |
| Team Overview | Headcount, who's off, capacity, upcoming reviews, payroll cost | HRMS | L1 |

**Each dashboard is a single page with 4-6 widgets. Not 30 charts. Not configurable in Phase 1.** If you need more, use natural language queries.

### 3. Natural Language Queries

Ask questions, get answers. The primary way to explore data beyond the briefing and dashboards.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Ask anything | "How much revenue did Acme generate this year?" → query DB → formatted answer | L2 |
| Cross-module queries | "How many hours did the team spend on the Acme project and was it profitable?" (PM hours + Accounts revenue/expenses) | L2 |
| Follow-up questions | Maintains context: "Now show me that by quarter" after an initial query | L2 |
| Visualization selection | AI picks the right chart type (bar, line, table, number) based on the answer | L2 |
| Show your work | Shows the data sources and logic behind the answer (transparency, not black box) | L2 |
| Save as widget | If you ask a question you like, save it as a dashboard widget for ongoing monitoring | L1 |

**Examples of questions the system can answer:**

```
SALES:
"How many deals did we close this quarter?"
"What's our win rate this year vs last year?"
"Which deals have been in the same stage for more than 2 weeks?"
"Show me all deals closing this month over $5K"

FINANCE:
"What's our burn rate?" 
"How many months of runway do we have?"
"What's our MRR growth rate?"
"How much do we spend on software subscriptions?"
"Show me revenue by client this quarter"
"What invoices are overdue?"

TEAM:
"Who's on leave next week?"
"What's our total payroll cost?"
"How many people have we hired this year?"

PROJECTS:
"What percentage of tasks are overdue?"
"Which project is most behind schedule?"
"How many hours did we spend on the Acme project?"

CROSS-MODULE:
"If we close the TechCo deal, what does our cash position look like?"
"What's our revenue per employee?"
"Is the Acme project profitable? (revenue from invoices - team hours × cost)"
"Which clients generate the most revenue relative to support effort?"
```

### 4. Alerts & Anomaly Detection

Proactive notifications when something changes significantly. Not a separate feature — woven into the briefing and notification system.

| Alert | What Triggers It | Level |
|-------|-----------------|-------|
| Runway alert | Runway drops below 9 months (or user-configured threshold) | L1 |
| Burn rate spike | Burn rate increases >20% month-over-month | L1 |
| Revenue drop | MRR/revenue drops >10% month-over-month | L1 |
| Pipeline drop | Total pipeline value drops >20% in a week | L1 |
| Overdue invoices | Invoice becomes 30+ days overdue | L1 |
| Stale deals | Deal with no activity for 14+ days | L1 |
| Cash flow warning | Projected cash position goes negative within 60 days | L1+L2 |
| Unusual expense | Expense significantly above normal for that vendor/category | L2 |
| Team capacity | More tasks assigned than capacity (all team members at >100% load) | L1 |
| Customer concentration risk | >40% of trailing 30-day revenue from top 3 clients | L1 |

### 5. Reports (Exportable)

For board meetings, investor updates, or accountant handoffs.

| Report | What It Contains | Level |
|--------|-----------------|-------|
| Financial summary (monthly/quarterly) | P&L, cash flow, balance sheet summary, key metrics, AI narrative | L1+L2 |
| Sales report | Pipeline summary, closed deals, win/loss analysis, forecast | L1+L2 |
| Project report | Active projects, progress, hours spent, profitability per project | L1 |
| Team report | Headcount, hires/departures, leave utilization, payroll cost | L1 |
| Investor update | AI-generated one-pager: revenue, growth, burn, runway, key wins, key risks | L2 |
| Export formats | PDF and CSV for all reports | L1 |
| Scheduled reports | Auto-generate and email weekly or monthly | L1 |

### 6. KPI Tracking

Track your most important numbers over time.

| Feature | What It Does | Level |
|---------|-------------|-------|
| KPI cards | Pin key metrics to the Business Overview dashboard. Number + trend arrow + comparison. | L1 |
| Goal tracking | Set targets: "Hit $50K MRR by June." Track progress. | L1 |
| Period comparison | This month vs last month. This quarter vs same quarter last year. | L1 |
| Trend charts | Any KPI over time (line chart, auto-generated) | L1 |

---

## Cross-Module Intelligence (The Rubl Advantage)

These queries/insights are ONLY possible because all modules share one database:

| Insight | Modules Combined | Level |
|---------|-----------------|-------|
| "Revenue per employee" | Accounts (revenue) + HRMS (headcount) | L1 |
| "Is the Acme project profitable?" | Accounts (invoiced amount) - PM (hours × employee cost rate from HRMS) | L1 |
| "If we hire 2 people, how does runway change?" | HRMS (salary) + Accounts (burn rate, cash balance) | L1+L2 |
| "Pipeline-to-capacity: can we deliver what we're selling?" | CRM (pipeline) + PM (current workload) + HRMS (team capacity) | L1+L2 |
| "Customer health score" | CRM (deal activity, communication recency) + Accounts (payment history, overdue) + PM (delivery status) | L2 |
| "Which sales deals actually became profitable projects?" | CRM (deal) → Accounts (invoice) → PM (project cost) | L1 |
| "Cash flow forecast including pipeline probability" | CRM (deals × win probability) + Accounts (current cash + known expenses) | L2 |

---

## Phasing

### Phase 1 — MVP

**Daily Briefing:** (12 features)
1. Auto-generated daily briefing from all modules
2. In-app "Right Now" view
3. Email delivery (7am, user timezone)
4. Structured briefing (priority actions, deals, money, team, tasks, meetings)
5. Priority actions (AI-ranked top 3-5 items)
6. Deals summary
7. Money summary (cash, overdue, burn)
8. Team summary (who's off, capacity)
9. Tasks summary (due, overdue, progress)
10. Meetings today with context
11. Weekly digest
12. Briefing personalization (learns over time)

**Dashboards:** (5 pre-built)
13. Business Overview dashboard
14. Sales Pipeline dashboard
15. Financial Health dashboard
16. Project Status dashboard
17. Team Overview dashboard

**Natural Language Queries:** (6 features)
18. Ask anything (text input → query → answer)
19. Cross-module queries
20. Follow-up questions (conversational context)
21. Auto visualization selection
22. Show your work (transparency)
23. Save query as dashboard widget

**Alerts:** (10 alert types)
24. Runway alert
25. Burn rate spike
26. Revenue drop
27. Pipeline drop
28. Overdue invoice alert
29. Stale deal alert
30. Cash flow warning
31. Unusual expense alert
32. Team capacity alert
33. Customer concentration risk alert

**Reports:** (7 features)
34. Financial summary report (monthly)
35. Sales report
36. Project report
37. Team report
38. AI-generated investor update
39. PDF/CSV export
40. Scheduled report delivery (email)

**KPI Tracking:** (4 features)
41. KPI cards (pin metrics to dashboard)
42. Goal tracking (set + track targets)
43. Period comparison
44. Trend charts

**Phase 1 Total: ~44 features**

### Phase 2 — After Validation

45. Custom dashboard builder (drag-and-drop widgets)
46. Custom reports (filter by any dimension)
47. Cohort analysis (customer retention cohorts)
48. Forecasting with scenarios ("what if we close X and hire Y?")
49. Slack delivery for briefings and alerts
50. Benchmark comparisons (your metrics vs similar stage companies)
51. Advanced anomaly detection (ML-based, not just threshold)
52. Customer lifetime value calculation
53. CAC calculation (if marketing spend tracked)
54. Funnel conversion visualization (lead → deal → invoice → payment)

### Phase 3 — Growth

55. Embedded analytics (share dashboards with investors/board)
56. Predictive revenue forecasting (ML model)
57. Department P&L
58. Multi-entity consolidated reporting
59. API for custom analytics integrations

---

## Key Design Decisions

1. **The briefing IS the analytics module.** Most founders won't open a dashboard tab. They'll read their morning briefing. Design the briefing as the primary analytics delivery mechanism, not a secondary feature.

2. **5 pre-built dashboards, not a dashboard builder (Phase 1).** Custom dashboards are a Phase 2 feature. In Phase 1, the 5 pre-built ones cover 90% of needs. Natural language queries handle the other 10%.

3. **Natural language > chart configuration.** Instead of dragging widgets and configuring filters, the user types "show me revenue by client this quarter" and gets a chart. Faster, more accessible, no learning curve.

4. **Alerts are proactive, not opt-in.** The system monitors key thresholds automatically. Users don't configure alerts in Phase 1 — the defaults cover the critical ones (runway, burn, revenue, overdue invoices).

5. **Cross-module intelligence is the moat.** "Revenue per employee" requires HRMS + Accounts. "Project profitability" requires PM + Accounts + HRMS. "Pipeline-to-capacity" requires CRM + PM + HRMS. None of this is possible with separate tools.

6. **AI generates narratives, not just charts.** The investor update report is not "here are 10 charts." It's "here's a one-page narrative with the key numbers embedded." AI writes the story; data provides the facts.

7. **~44 features.** Appropriate for a module that's primarily passive (pushes insights) rather than interactive (user builds things). The intelligence comes from cross-module data, not from feature count.
