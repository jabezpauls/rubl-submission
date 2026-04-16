# Rubl HRMS/People Module — Complete Feature Set (Redesigned for Tiny Teams)

> **Date:** April 2026
> **Purpose:** People management features designed specifically for teams of 1-20 people where the founder IS the HR department. Not an enterprise HRMS scaled down — a purpose-built system for tiny teams.
> **Core Problem (from problems.md, Itch Score 82.2):** "Businesses employing fewer than 10 workers spend hours each month manually calculating employee salaries factoring in variable elements like paid leave, unpaid absences, overtime hours, and festival bonuses because payroll software is designed for larger organizations and doesn't offer one-click processing for tiny teams."

---

## Design Principle

A founder with 5 employees spends ~8 hours/month on people admin. Most of that is:
- Calculating pay manually (factoring leave, overtime, bonuses) — **3-4 hours**
- Tracking who's off when — **1-2 hours**
- Onboarding a new hire (collecting docs, setting up accounts) — **4-8 hours per hire**
- Hunting for documents across Google Drive — **1-2 hours**

Rubl's HRMS cuts this to **under 1 hour/month** by automating the repetitive parts. It is NOT BambooHR or Gusto. It's the system a 5-person founder would build themselves if they had time — a simple team roster, a leave tracker, a pay calculator, and a checklist for new hires.

**The bar:** If a feature wouldn't matter to a team of 6 people, it doesn't ship in Phase 1.

---

## Feature Set

### 1. Team Roster (Not "Employee Directory")

A simple, human list of who's on your team. Not an enterprise HRIS.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Team member profiles | Name, role, email, phone, start date, photo. That's it for basics. | L1 |
| Same Person entity as CRM | An employee is the same Person record as a CRM contact. No duplication. Tag: "team_member". | L1 |
| Employment type | Full-time, part-time, contractor, intern. Affects pay calculation. | L1 |
| Compensation info | Monthly salary OR hourly rate OR project rate. Currency. Pay frequency (monthly/biweekly). | L1 |
| Emergency contact | One emergency contact per person. | L1 |
| Personal details | Date of birth, personal email, address (for contracts/tax purposes). | L1 |
| Custom fields | Add whatever you need: T-shirt size, dietary preferences, bank details. JSON-based. | L1 |
| Team list view | Simple table: name, role, status, start date. Filterable. Searchable. | L1 |
| Team member status | Active / On Leave / On Notice / Departed. Auto-updated from leave and offboarding. | L1 |
| Contractor tracking | Same roster, different tag. Track rate, invoice frequency, contract end date. | L1 |

**What's NOT here:** Org chart (you all know who reports to whom), department hierarchy (you ARE the department), skill matrices, competency mapping, workforce planning. Those are for 50+ person companies.

### 2. Leave Tracker (The Spreadsheet Killer)

The #1 thing that breaks first when a team grows past 3 people. Replace the shared Google Sheet.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Leave types | Pre-configured: PTO/Vacation, Sick Leave, Unpaid Leave, Work from Home (optional). Custom types addable. | L1 |
| Leave allowance | Set annual days per type per person. Or set a policy (e.g., "everyone gets 20 PTO days"). | L1 |
| Leave request (form) | Pick type, pick dates, optional note. Submit. | L1 |
| Leave request (chat) | "I'm taking Thursday off" → AI extracts: who, date, type → creates request | L2 |
| One-tap approval | Founder/manager gets notification → tap Approve or Reject. Done. | L1 |
| Leave balance | Real-time: how many days each person has left per type. Visible to them and to manager. | L1 |
| Team calendar | Simple visual: who's off this week / this month. Prevents "everyone's out on Friday" situations. | L1 |
| Public holidays | Configure holidays for your location(s). Auto-deducted from working days. | L1 |
| Half-day leave | Support half-day requests (morning off / afternoon off). | L1 |
| Leave → Pay calculation | Leave days automatically feed into monthly pay calculation. Unpaid leave deducts from salary. | L1 (cross-module) |
| Leave → daily briefing | "Mike is off today and tomorrow. Sarah has 3 days left this year." | L1 (cross-module) |
| Leave → PM | When someone's on leave, their tasks show a "person unavailable" flag. | L1 (cross-module) |
| Leave history | Full history per person. "Sarah took 8 days in Q1, 5 in Q2..." | L1 |
| Year-end carry-forward | Auto-calculate carry-forward based on your policy. Simple: carry X days, lose the rest. | L1 |
| Comp-off | Award extra leave for weekend/overtime work. Track separately. | L1 |

### 3. Pay Calculator (The 82.2 Itch Score Problem)

This is the core pain point. Founders of tiny teams spend 3-4 hours/month calculating pay in spreadsheets. Rubl does it in one click.

**What this IS:** A calculator that takes salary + leave + overtime + bonuses/deductions and produces a net payable amount per person per month.

**What this is NOT:** A payroll compliance system. No tax withholding calculation. No government filing. No pay stub generation with legal formatting. The founder enters their own tax/deduction amounts or calculates them separately.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Monthly pay run | One screen: all team members, their base pay, adjustments, final amount. One-click generate. | L1 |
| Base pay calculation | For salaried: monthly salary. For hourly: hours worked (from timesheet) × rate. For daily: days worked × rate. | L1 |
| Leave deductions (auto) | Unpaid leave days auto-deducted from base pay. System knows leave days from Leave Tracker. No manual calculation. | L1 |
| Overtime additions (auto) | If overtime hours logged (from attendance/timesheet), auto-calculate at configured rate (1x, 1.5x, 2x). | L1 |
| Bonus / ad-hoc additions | Add one-time bonuses: festival bonus, performance bonus, referral bonus, reimbursement. Per person per month. | L1 |
| Deductions | Add deductions: advance repayment, penalty, insurance premium, any custom deduction. Per person per month. | L1 |
| Tax / statutory deductions | User enters amounts manually OR sets a formula (e.g., "12% of base for PF, 1.75% for ESI"). NOT auto-calculated from tax law. | L1 |
| Net payable | Base + overtime + bonuses - unpaid leave - deductions - tax = net payable. Auto-calculated. | L1 |
| Pay summary per person | Line-by-line breakdown: base, +overtime, +bonus, -leave, -deductions, -tax = net. | L1 |
| Pay run history | Every month's pay run saved. Searchable. Comparable month over month. | L1 |
| Pay run → Accounts | Total payroll amount auto-posted as expense in Accounts module. Per-person breakdown available. | L1 (cross-module) |
| Contractor pay | Separate: contractor rate × hours/deliverables. No leave/overtime calculation. Just amount owed. | L1 |
| Contractor invoice matching | If contractor sends an invoice → match to their record. Track paid/unpaid. | L1 |
| Pay slip generation | Simple pay slip: employee name, period, base, additions, deductions, net. PDF downloadable. Not legally formatted — just a record. | L1 |
| Bulk pay processing | "Run payroll" for all employees at once. Review, adjust, confirm. One flow. | L1 |
| AI pay anomaly detection | "Mike's pay this month is 40% less than usual — 8 unpaid leave days. Is this correct?" | L2 |
| Festival bonus template | Configure recurring bonuses: "Diwali bonus = 50% of base salary in October". Auto-applied. | L1 |
| Variable pay support | Configure variable components: "Base 70% + performance variable 30%". Monthly or quarterly calculation. | L1 |
| Payroll in briefing | "Monthly payroll due in 3 days. Total: ₹4,50,000. 2 items need review (Mike's overtime, Sarah's bonus)." | L1 (cross-module) |

**The "One-Click" Promise from the Problem Statement:**
1. System auto-populates: base salary for each person
2. System auto-deducts: unpaid leave days (from leave tracker)
3. System auto-adds: overtime (from timesheet, if used)
4. System auto-applies: recurring bonuses (festival bonus, etc.)
5. User reviews the summary, makes any manual adjustments
6. User clicks "Process" → pay amounts finalized, pay slips generated, expense posted to Accounts

That's the one-click payroll for tiny teams. No compliance, no tax filing — just the math.

### 4. Simple Onboarding (A Checklist, Not a System)

When a 5-person team hires person #6, the founder needs a checklist so nothing gets forgotten. Not a 13-feature onboarding suite.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Onboarding checklist | Pre-built template: collect docs, set up email/tools, assign equipment, introduce to team, first-week tasks. Customizable. | L1 |
| Auto-create on new hire | When you add someone to the team roster → checklist auto-generates | L1 |
| Task assignment | Each item assigned to someone (founder, new hire, office admin) with due date | L1 |
| Document collection | Required docs list: ID, tax form, NDA, contract, bank details. Track submitted/pending per item. | L1 |
| E-signature | Sign offer letter and NDA digitally within Rubl. No DocuSign needed. | L1 |
| AI offer letter generation | Template + person data (name, role, salary, start date) → AI generates offer letter → user reviews and sends | L2 |
| Equipment tracking | Simple: what equipment was assigned? Laptop serial number, phone, etc. | L1 |
| Onboarding → PM | First-week tasks appear in the new hire's PM task list | L1 (cross-module) |
| Onboarding progress | Simple view: 8/12 items complete. 2 overdue. | L1 |

### 5. Simple Offboarding

When someone leaves, make sure their work doesn't disappear and their access gets revoked.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Offboarding checklist | Pre-built: revoke access, collect equipment, reassign work, final documents. Customizable. | L1 |
| Auto-trigger | When team member status → "departed" → checklist auto-generates | L1 |
| Access revocation list | List all tools/accounts this person has. Track: revoked? | L1 |
| Equipment return | Track: laptop returned? Phone? Badge? Keys? | L1 |
| Work reassignment | Auto-flag: this person had 5 open tasks, 3 active deals, 12 contacts. Assign to someone else. | L1 (cross-module) |
| Final pay calculation | Auto-calculate: remaining salary + accrued leave payout + any pending reimbursements. Feed to Accounts. | L1 (cross-module) |
| Exit note | Simple: why did they leave? (Resigned / terminated / contract ended / mutual). Private note. | L1 |

### 6. Document Storage

Keep employment docs in one place instead of scattered across Google Drive, email, and the founder's laptop.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Per-person document folder | Each team member has a docs section: upload contracts, IDs, tax forms. | L1 |
| Document categories | Simple: Contract, ID/Passport, Tax, NDA, Other. Customizable. | L1 |
| Upload files | Drag and drop. PDF, image, doc. | L1 |
| E-signature | Sign docs digitally within Rubl. | L1 |
| Template-based generation | Generate offer letter, experience letter, salary certificate from template + employee data. | L1+L2 |
| Expiry alerts | Set expiry on visa, work permit, contract. Get reminded before it expires. | L1 |
| Company docs | Central place for employee handbook, policies, SOPs. Everyone can access. | L1 |
| Document search | Find documents by person, type, or keyword. | L1 |

### 7. Basic Attendance (Optional, Trust-Based)

For teams that need to track hours (hourly workers, client billing, overtime calculation). Completely optional — many small teams won't use this.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Simple check-in | "I'm working today" via web/mobile/chat. Not a time clock — a presence signal. | L1 |
| Hours logging | Log hours per day. Optional: link to project for billing. | L1 |
| Weekly timesheet | Simple table: Mon-Fri, hours per day. Submit. | L1 |
| Overtime flag | Hours > daily/weekly limit → flagged as overtime. Feeds into pay calculation. | L1 |
| Project time → PM | Hours logged against projects feed into PM workload view and Accounts project profitability. | L1 (cross-module) |
| Who's in today | Simple: 4/5 team members working today. Mike hasn't checked in. | L1 |

### 8. Performance (Lightweight)

For teams of 5-20, formal performance reviews are usually overkill. But basic goal tracking and periodic check-ins matter.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Goals per person | Simple goal list: "Ship feature X by March" / "Close 5 deals this quarter". Track done/not done. | L1 |
| Periodic check-in | Configurable cadence (monthly/quarterly). Simple form: what went well, what to improve, goals for next period. | L1 |
| Self-review | Employee fills in their own assessment. | L1 |
| Manager notes | Manager adds notes from the check-in. Stored on employee profile. | L1 |
| AI review draft | AI drafts a summary from: goals progress + recent activities + manager notes. Manager edits. | L2 |
| Feedback/praise | Quick: "Sarah did amazing on the Acme presentation." Stored on her profile. Visible to team. | L1 |
| Review history | Past reviews and check-ins accessible on profile. | L1 |

---

## Cross-Module Integration (The Rubl Advantage)

The entire point of building HRMS into the same platform as CRM, Accounts, and PM:

### Leave → Everything

```
Sarah requests Thursday off
  → Manager approves (one tap)
  → Leave Tracker: balance updated
  → Team Calendar: Thursday blocked
  → Pay Calculator: if unpaid leave, auto-deducted from next pay run
  → PM: Sarah's tasks flagged "person unavailable Thursday"
  → CRM: if Sarah owns deals, flag "deal owner on leave Thursday"
  → Daily Briefing: "Sarah off Thursday. 2 tasks and 1 deal need coverage."
```

### New Hire → Everything

```
Founder adds Priya to team roster
  → Onboarding checklist auto-created
  → Onboarding tasks appear in PM (Priya's task list + founder's task list)
  → Accounts: monthly payroll expense updated (+Priya's salary)
  → CRM: if sales role, Priya gets her own pipeline view
  → Daily Briefing: "Priya starts Monday. 4 onboarding tasks pending."
```

### Employee Departs → Everything

```
Mike's status changed to "departed"
  → Offboarding checklist auto-created
  → PM: Mike's 5 open tasks flagged for reassignment
  → CRM: Mike's 12 contacts and 3 deals flagged for reassignment
  → Accounts: final pay calculated (salary + leave payout), posted as expense
  → Accounts: remove from recurring payroll expense
  → Daily Briefing: "Mike's departure: 5 tasks and 3 deals need reassignment."
```

### Pay Run → Accounts

```
Founder runs monthly payroll
  → Each person: base + overtime + bonuses - leave - deductions = net
  → Total payroll auto-posted as expense in Accounts
  → Per-person breakdown available in expense details
  → Cash flow dashboard updated with payroll outflow
  → Daily Briefing: "Payroll processed: ₹4,50,000 total."
```

---

## Phasing

### Phase 1 — MVP

**Team Roster:** (10 features)
1. Team member profiles (basic fields)
2. Same Person entity as CRM (no duplication)
3. Employment type (full-time/part-time/contractor)
4. Compensation info (salary/rate)
5. Emergency contact
6. Personal details (DOB, address)
7. Custom fields
8. Team list view (searchable, filterable)
9. Status tracking (active/leave/notice/departed)
10. Contractor tracking

**Leave Tracker:** (15 features)
11. Leave types (PTO, sick, unpaid, WFH, custom)
12. Leave allowance (per person or policy-based)
13. Leave request (form)
14. Leave request (chat: "I'm off Thursday")
15. One-tap approval
16. Leave balance (real-time)
17. Team calendar (who's off when)
18. Public holidays
19. Half-day leave
20. Leave → Pay calculation integration
21. Leave → Daily briefing
22. Leave → PM (person unavailable flag)
23. Leave history
24. Year-end carry-forward
25. Comp-off tracking

**Pay Calculator:** (19 features)
26. Monthly pay run (all employees, one screen)
27. Base pay calculation (salary/hourly/daily)
28. Auto leave deductions (from leave tracker)
29. Auto overtime additions (from timesheet)
30. Bonus additions (one-time, per person)
31. Deductions (custom, per person)
32. Tax/statutory deduction fields (user-entered amounts or formulas)
33. Net payable auto-calculation
34. Pay summary per person (line-by-line breakdown)
35. Pay run history
36. Pay run → Accounts (auto-post as expense)
37. Contractor pay tracking
38. Contractor invoice matching
39. Simple pay slip (PDF)
40. Bulk pay processing ("run payroll" for all)
41. AI pay anomaly detection
42. Festival bonus templates
43. Variable pay support
44. Payroll in daily briefing

**Onboarding:** (9 features)
45. Onboarding checklist template
46. Auto-create on new hire
47. Task assignment with due dates
48. Document collection tracking
49. E-signature
50. AI offer letter generation
51. Equipment tracking
52. Onboarding → PM integration
53. Onboarding progress view

**Offboarding:** (7 features)
54. Offboarding checklist
55. Auto-trigger on departure
56. Access revocation list
57. Equipment return tracking
58. Work reassignment (cross-module: PM tasks + CRM contacts/deals)
59. Final pay calculation → Accounts
60. Exit note

**Document Storage:** (8 features)
61. Per-person document folder
62. Document categories
63. File upload
64. E-signature
65. Template-based document generation
66. Expiry alerts
67. Company docs repository
68. Document search

**Attendance (Optional):** (6 features)
69. Simple check-in
70. Hours logging
71. Weekly timesheet
72. Overtime flag → Pay calculator
73. Project time → PM
74. Who's in today

**Performance (Lightweight):** (7 features)
75. Goals per person
76. Periodic check-in (configurable cadence)
77. Self-review
78. Manager notes
79. AI review draft
80. Feedback/praise
81. Review history

**Phase 1 Total: 81 features**

### Phase 2 — After Validation

82. Recruitment: job posting + simple candidate pipeline
83. Offer → onboarding conversion
84. Expense reimbursement workflow (employee submits → approval → Accounts)
85. Benefits tracking (simple: list what each person gets)
86. Engagement pulse survey (quick anonymous survey, quarterly)
87. API-based access revocation (Google Workspace, Slack)
88. Leave encashment (pay out unused leave)
89. Reporting: headcount trends, leave utilization, cost per employee
90. Multi-location holiday calendars

### Phase 2 — Growth

91. Skill tracking / competency matrix
92. Probation tracking + auto-review trigger
93. Contract renewal management
94. Training/certification tracking
95. Advanced attendance (for teams that need shift scheduling)
96. Multi-entity HRMS (multiple companies/brands)

---

## Key Design Decisions (Revised)

1. **Built for 5 people, scales to 20.** Every feature is useful at 5 employees. Nothing requires 50+ people to make sense. Features that only matter at scale (org charts, department structures, compensation benchmarking) are deferred.

2. **Pay Calculator directly addresses the 82.2 itch score.** It's not a payroll compliance system — it's a spreadsheet replacement. Base + overtime + bonuses - leave - deductions = net. One click. The founder handles tax amounts themselves (enters the number or a simple formula).

3. **Leave via chat is the onramp.** "I'm off Thursday" is the first AI-native interaction most team members will have with Rubl. It's simple, useful, and immediately demonstrates the "AI does the work" principle.

4. **Cross-module is the moat.** Leave → pay calculation → accounts → cash flow → briefing. This chain ONLY works because we own all modules. BambooHR + QuickBooks + Asana could never do this.

5. **No surveillance, ever.** Check-ins are optional presence signals. No GPS. No screenshots. No keystroke logging. Trust-based for knowledge workers.

6. **81 features, not 104.** Cut 23 features by removing enterprise bloat: 360 feedback, compensation dashboards, compliance audit trails, team announcements, birthday tracking, policy acknowledgment tracking, bulk document requests, skill matrices. These are Phase 2/3 if ever.
