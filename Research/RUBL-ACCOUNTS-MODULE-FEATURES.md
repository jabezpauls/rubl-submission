# Rubl Accounts Module — Complete Feature Set (Self-Contained, No Integrations)

> **Date:** April 2026
> **Purpose:** Detailed feature list for Rubl's Accounts module — a COMPLETE accounting, invoicing, and financial management system built into the platform. No QuickBooks. No Xero. No external dependencies.
> **Sources:** QuickBooks, Xero, FreshBooks, Wave, Zoho Books, Mercury, Brex, Ramp, Stripe Billing, Puzzle, Digits, Truewind, Docyt + Rubl research corpus

---

## Design Principle

**Rubl replaces QuickBooks/Xero/FreshBooks entirely for businesses with <20 employees.** The user never leaves the platform for financial operations. Every financial feature is built in, AI-native, and connected to CRM, PM, HRMS, and Comms modules through the event system.

Payroll calculation is OUT (too legally regulated per jurisdiction). Instead, payroll is treated as a **recurring expense** that users log monthly. Everything else — invoicing, expenses, bank reconciliation, financial reporting, tax tracking, accounts receivable, accounts payable — is fully built in.

---

## Feature Set by Category

### 1. Chart of Accounts & General Ledger

The foundation. Without this, you can't do proper financial reporting.

| Feature | Rubl Way | Level |
|---------|----------|-------|
| Default chart of accounts (pre-built for startups/SMBs) | Template chart on signup: Revenue, COGS, Operating Expenses (broken into sub-categories), Assets, Liabilities, Equity. User can customize. | L1 |
| Custom accounts | Add/rename/reorganize accounts. AI suggests accounts based on detected transactions. | L1+L2 |
| Double-entry bookkeeping | Every transaction creates a debit + credit automatically. User never sees journal entries unless they want to — the system handles it behind the scenes. | L1 |
| Journal entries | Auto-generated from invoices, expenses, payments. Manual journal entries available for accountants. | L1 |
| General ledger view | Full transaction log filterable by account, date, amount. | L1 |
| Auto-posting | Invoices, expenses, payments auto-post to correct accounts. User never manually "posts" anything. | L1 |
| AI account suggestion | When a new transaction type appears, AI suggests which account it belongs to. | L2 |
| Fiscal year configuration | Set fiscal year start, support calendar year or custom. | L1 |
| Opening balances | Enter opening balances when setting up (migration from previous system). | L1 |

### 2. Invoicing (Accounts Receivable)

| Feature | Rubl Way | Level |
|---------|----------|-------|
| Create invoice (form) | Standard form: client, line items, amounts, tax, due date. Auto-populated from org/contact data. | L1 |
| Create invoice (chat) | "Invoice Acme $15K for website redesign, due in 30 days" → AI creates invoice | L2 |
| Create invoice (from deal) | `deal.won` event → auto-generate invoice from deal data (amount, client, description). Proposed action — user approves. | L1 |
| Create invoice (from estimate) | One-click convert estimate/quote to invoice | L1 |
| Branded templates | Logo, colors, fonts from org settings. Multiple templates. | L1 |
| Auto-numbering | Sequential, configurable prefix (INV-001, INV-002...) | L1 |
| Line items | Item name, description, quantity, rate, amount. Tax per line or per invoice. | L1 |
| Product/service catalog | Saved items with default rates for quick invoicing | L1 |
| Recurring invoices | Set frequency (weekly/monthly/quarterly/annual) + auto-send. AI also detects recurring patterns and suggests. | L1+L2 |
| Partial payments | Track multiple payments against one invoice. Auto-calculate remaining. | L1 |
| Deposits / Retainers | Collect upfront payment, apply to future invoices | L1 |
| Late fees | Auto-calculate based on org policy (% per month or flat fee after X days) | L1 |
| Discounts | Per-line or per-invoice discounts (% or fixed amount) | L1 |
| Invoice PDF generation | Professional PDF with all details + payment instructions | L1 |
| Send via Gmail | Send from user's own email (personal, not "no-reply@rubl.com") | L1 |
| Payment links | Embedded link in invoice for online payment (Stripe in Phase 2, manual marking in Phase 1) | L1 |
| Invoice status tracking | Draft → Sent → Viewed → Partially Paid → Paid → Overdue → Voided | L1 |
| Overdue detection | Cron job checks daily, emits `invoice.overdue` event | L1 |
| AI-drafted payment reminders | AI drafts reminder using CRM context (tone, relationship), user approves | L2 |
| Automated reminder sequences | 3-7-14-30 day overdue escalation. User configures cadence. | L1 |
| Invoice aging report | AR aging: current, 1-30, 31-60, 61-90, 90+ days | L1 |
| Customer statements | Generate statement showing all invoices + payments for a client | L1 |
| Estimates / Quotes | Create estimate with same fields as invoice. Client can view. Convert to invoice. | L1 |
| Credit notes | Issue credit against an invoice (partial or full). Auto-adjusts balance. | L1 |
| Duplicate invoice detection | AI flags if you're invoicing the same client + amount within 30 days | L2 |
| Multi-currency invoicing | Set currency per client. Exchange rate at invoice date. | L1 |
| Invoice notes / terms | Custom footer with payment terms, notes, bank details | L1 |

### 3. Expense Tracking & Management

| Feature | Rubl Way | Level |
|---------|----------|-------|
| Record expense (form) | Vendor, amount, category, date, notes, receipt attachment | L1 |
| Record expense (chat) | "Spent $200 on client lunch with Sarah at Acme" → creates expense linked to contact + categorized | L2 |
| Bank data import (CSV/OFX) | Upload bank statement → AI parses and creates expense records | L1+L2 |
| Bank feed (live) | Plaid connection for auto-import of transactions (Phase 2 for live, Phase 1 for CSV) | L1 |
| AI transaction categorization | AI classifies each transaction by vendor name + description → category. 90%+ accuracy with learning. | L2 |
| Correction-based learning | User corrects a category → AI learns for future transactions from same vendor | L2 |
| Expense categories | Pre-built (rent, utilities, software, marketing, travel, meals, office supplies, payroll, contractor, etc.) + custom | L1 |
| Sub-categories | e.g., Marketing → Ads, Content, Events. Configurable. | L1 |
| Recurring expenses | Mark an expense as recurring (monthly rent, SaaS subscriptions). Auto-creates each period. | L1 |
| SaaS subscription detection | AI identifies recurring charges from bank data → builds subscription inventory | L2 |
| Subscription dashboard | All detected subscriptions: vendor, amount, frequency, last charge date, annual total | L1 |
| Duplicate subscription detection | AI flags overlapping services (e.g., two project management tools, two email tools) | L2 |
| Subscription cost trend | Monthly SaaS spend over time. Alert on price increases. | L1 |
| Anomaly detection | AI flags unusual transactions: 10x normal amount, new vendor, duplicate charges | L2 |
| Billable expenses | Tag expense as billable to client/project → auto-include in next invoice | L1 |
| Split transactions | Split one bank transaction across multiple categories/projects | L1 |
| Vendor tracking | Auto-create vendor records from transactions. Vendor history, total spend. | L1+L2 |
| Receipt attachment | Upload receipt image to expense record. (OCR extraction in Phase 2.) | L1 |
| Receipt OCR | Photo of receipt → AI extracts vendor, amount, date, items | L2 |
| Mileage tracking | Log mileage for business travel. Standard rate calculation. | L1 |
| Tags on expenses | Custom tags (e.g., "client: Acme", "trip: NYC conference") for flexible filtering | L1 |

### 4. Bill Pay / Accounts Payable

| Feature | Rubl Way | Level |
|---------|----------|-------|
| Record bills (incoming invoices from vendors) | Enter or upload vendor invoice. Due date, amount, vendor, category. | L1 |
| AI bill data extraction | Upload vendor invoice PDF/image → AI extracts vendor, amount, due date, line items | L2 |
| Bill status tracking | Draft → Approved → Scheduled → Paid → Overdue | L1 |
| Bill payment recording | Mark bill as paid (manual recording of payment date + method) | L1 |
| Recurring bills | Template for monthly bills (rent, hosting, etc.). Auto-creates. | L1 |
| Bill reminders | Upcoming due dates surfaced in daily briefing | L1 |
| Vendor credits | Track credits from vendors. Apply to future bills. | L1 |
| AP aging report | What you owe: current, 1-30, 31-60, 61-90, 90+ days | L1 |
| Purchase orders | Create PO → send to vendor → match to received bill | L1 |
| Three-way matching | PO vs received goods vs vendor bill — flag discrepancies | L1+L2 |
| Bill approval workflows | For teams: bill → manager approval → payment. Phase 2 (needs team features). | - |

### 5. Bank Reconciliation

| Feature | Rubl Way | Level |
|---------|----------|-------|
| Bank account setup | Add bank accounts with name, type (checking, savings, credit card), currency | L1 |
| Transaction import (CSV/OFX) | Upload bank statement file | L1 |
| Transaction import (live feed) | Plaid integration for auto-import | L1 (Phase 2 for Plaid) |
| Auto-matching | AI matches bank transactions to invoices, bills, and recorded expenses by amount + date + description | L2 |
| Suggested matches | When auto-match isn't confident, show suggestions with confidence score | L2 |
| Manual matching | User matches unmatched transactions to existing records | L1 |
| Create from bank | Unmatched bank transaction → one-click create expense or income record | L1 |
| Reconciliation status | Per-account: reconciled balance, unreconciled items count, last reconciled date | L1 |
| Bank rules | "Transactions from 'AMZN*' always categorize as 'Office Supplies'" — user-created rules | L1 |
| Continuous reconciliation | AI reconciles in background as new transactions arrive (not just month-end batch) | L2 |
| Reconciliation report | Summary of matched, unmatched, and discrepancies for review | L1 |
| Multi-account dashboard | All bank accounts with current balances, last synced date | L1 |

### 6. Financial Reporting

| Feature | Rubl Way | Level |
|---------|----------|-------|
| Profit & Loss (Income Statement) | Revenue - COGS - Expenses = Net income. By month/quarter/year. Comparison periods. | L1 |
| Balance Sheet | Assets, Liabilities, Equity. Point-in-time snapshot. | L1 |
| Cash Flow Statement | Operating, Investing, Financing activities. Direct or indirect method. | L1 |
| Trial Balance | All accounts with debit/credit balances. For accountant review. | L1 |
| Accounts Receivable Aging | Who owes you, how old, total outstanding | L1 |
| Accounts Payable Aging | What you owe, how old, total payable | L1 |
| Revenue by Client | Total revenue per client over time | L1 |
| Revenue by Product/Service | Revenue per item from invoice line items | L1 |
| Expense by Category | Total expenses per category over time | L1 |
| Expense by Vendor | Total spending per vendor over time | L1 |
| Budget vs Actual | Set budgets per category. Compare actual spending. Variance report. | L1 |
| Burn Rate | Trailing 3-month average expenses. Trend line. | L1 |
| Runway Projection | Cash balance ÷ burn rate = months of runway | L1 |
| MRR / ARR | Calculated from recurring invoices. Growth trend. | L1 |
| Cash Flow Dashboard | Money in, money out, current position, 30-day projection | L1 |
| Project Profitability | Revenue (invoices) - expenses (tagged to project) per project | L1 |
| Custom Reports | Filter any report by date range, account, category, client, project, tags | L1 |
| Report PDF Export | Generate professional PDF of any report for stakeholders/board/accountant | L1 |
| Scheduled Reports | Auto-generate and email reports weekly/monthly | L1 |
| Natural Language Queries | "How much did we spend on marketing in Q1?" "What's our MRR?" "Top 5 expenses last month?" | L2 |
| AI Financial Summary | Auto-generated weekly/monthly summary: key changes, anomalies, trends, alerts. Included in daily briefing. | L2 |
| Comparative Reports | This month vs last month. This quarter vs same quarter last year. | L1 |
| Department/Team Reporting | Expense breakdown by team (requires HRMS integration for team structure) | L1 |

### 7. Tax Tracking

| Feature | Rubl Way | Level |
|---------|----------|-------|
| Tax rates configuration | Set tax rates per jurisdiction (GST, VAT, sales tax). Multiple rates. | L1 |
| Tax on invoices | Auto-apply tax to invoice line items based on configured rates | L1 |
| Tax on expenses | Track tax paid on purchases (input tax credit tracking) | L1 |
| Tax summary report | Total tax collected, total tax paid, net tax liability by period | L1 |
| Tax category tagging | Tag transactions with tax categories for filing preparation | L1 |
| 1099 / contractor tracking | Tag vendors as contractors. Track payments. Generate 1099 summary at year end. | L1 |
| Tax export | Export tax data in format suitable for tax filing (by jurisdiction) | L1 |
| GST/VAT return preparation | Pre-filled tax return data (India GST, EU VAT, etc.) — not filing, just data preparation | L1 |
| Tax-deductible expense flagging | AI suggests which expenses are likely tax-deductible based on category | L2 |

*Note: Rubl prepares tax data. Actual tax filing is done through government portals or tax software. We give them the numbers; they file.*

### 8. Multi-Currency

| Feature | Rubl Way | Level |
|---------|----------|-------|
| Base currency per organization | Set home currency (USD, INR, EUR, etc.) | L1 |
| Multi-currency invoices | Invoice in client's currency. Auto-convert at current rate. | L1 |
| Multi-currency expenses | Record expenses in any currency. Convert to base. | L1 |
| Exchange rate feeds | Auto-update exchange rates daily (free API: exchangerate.host or similar) | L1 |
| Manual exchange rate override | For specific transactions where bank rate differs | L1 |
| Unrealized gain/loss tracking | Track value changes on outstanding foreign invoices | L1 |
| Currency-specific reports | View reports in base currency or transaction currency | L1 |

### 9. Payment Collection (Built-in)

| Feature | Rubl Way | Level |
|---------|----------|-------|
| Payment link on invoices | Generate unique payment link per invoice | L1 |
| Stripe payment gateway | Accept credit card, debit card, ACH via Stripe | L1 |
| Razorpay / local gateways | For India: UPI, netbanking, cards via Razorpay | L1 |
| Manual payment recording | Mark invoice as paid (check, bank transfer, cash) with date + reference | L1 |
| Partial payment recording | Record partial amount. Auto-update invoice balance. | L1 |
| Payment receipt generation | Auto-generate payment receipt when invoice is marked paid | L1 |
| Auto-reconciliation with gateway | Stripe/Razorpay webhook → auto-mark invoice as paid + post to ledger | L1 |
| Refund processing | Process refund → credit note created → ledger updated | L1 |
| Failed payment retry | If gateway payment fails, send retry notification to client | L1 |

### 10. Payroll-as-Expense

| Feature | Rubl Way | Level |
|---------|----------|-------|
| Record payroll as recurring expense | Monthly payroll amount as a recurring expense. Breaks down by employee or lump sum. | L1 |
| Employee expense line items | Optional: break payroll into per-employee line items for tracking | L1 |
| Payroll category | Dedicated "Payroll" expense category with sub-categories (salary, benefits, taxes, contractor) | L1 |
| Contractor payments | Track individual contractor payments. 1099 summary at year end. | L1 |
| Payroll in financial reports | Payroll shows in P&L as operating expense. Included in burn rate. | L1 |

*Full payroll calculation (tax withholding, deductions, compliance) is not built in. Users enter the total amount from their payroll provider (or calculate manually for tiny teams). The system records and reports it.*

---

## Cross-Module Integration Features

### CRM → Accounts Events

| Trigger | Action | Level |
|---------|--------|-------|
| `deal.won` | Auto-generate invoice draft from deal data | L1 |
| `deal.lost` | Flag/void any associated draft invoices | L1 |
| Contact/Org updated in CRM | Update billing info on future invoices | L1 |

### Accounts → CRM Events

| Trigger | Action | Level |
|---------|--------|-------|
| `invoice.overdue` | Create activity on contact timeline + alert in briefing | L1 |
| `invoice.paid` | Create activity on contact timeline. If deal fully paid, update deal status. | L1 |
| `invoice.sent` | Log activity on contact record | L1 |

### Accounts → PM Events

| Trigger | Action | Level |
|---------|--------|-------|
| `invoice.paid` (for project-linked invoice) | Update project financial summary | L1 |
| Expense tagged to project | Include in project profitability calculation | L1 |

### Accounts → Analytics Events

| Trigger | Action | Level |
|---------|--------|-------|
| Any financial transaction | Update real-time financial dashboards | L1 |
| `schedule.daily_briefing` | Include: cash position, overdue invoices, burn rate, runway, expected payments | L1 |

### Accounts → HRMS Events

| Trigger | Action | Level |
|---------|--------|-------|
| Payroll expense recorded | Track cost per employee over time | L1 |
| Contractor payment recorded | Update contractor record in HRMS | L1 |

---

## Phasing

### Phase 1 — MVP

**Chart of Accounts & Ledger:**
1. Default chart of accounts for startups
2. Custom accounts (add/rename)
3. Double-entry auto-posting (behind the scenes)
4. Journal entry view for power users
5. General ledger view

**Invoicing:**
6. Create invoice (form + chat + from deal)
7. Branded templates
8. Auto-numbering
9. Line items with product/service catalog
10. Recurring invoices
11. Invoice PDF generation
12. Send via Gmail
13. Payment status tracking (draft → sent → paid → overdue)
14. Manual payment recording
15. Partial payments & deposits
16. Overdue detection + AI-drafted reminders
17. Automated reminder sequences (3/7/14/30 day)
18. Estimates/quotes → convert to invoice
19. Credit notes
20. Invoice aging report

**Expenses:**
21. Record expenses (form + chat)
22. Bank CSV/OFX import
23. AI transaction categorization
24. Correction-based learning
25. Expense categories (pre-built + custom)
26. Recurring expenses
27. SaaS subscription detection
28. Subscription dashboard
29. Billable expense tagging (link to client/project)
30. Vendor tracking (auto-created from transactions)
31. Receipt attachment (upload, no OCR yet)
32. Anomaly detection (unusual amounts, duplicates)

**Bills / AP:**
33. Record vendor bills
34. Bill status tracking
35. Bill payment recording
36. Recurring bills
37. AP aging report

**Bank Reconciliation:**
38. Bank account setup
39. CSV/OFX import
40. AI auto-matching (transactions to invoices/expenses)
41. Suggested matches with confidence
42. Manual matching
43. Create-from-bank (unmatched → new record)
44. Bank rules for recurring categorization
45. Reconciliation status dashboard

**Financial Reports:**
46. Profit & Loss
47. Balance Sheet
48. Cash Flow Statement
49. AR Aging
50. AP Aging
51. Revenue by client
52. Expense by category
53. Burn rate
54. Runway projection
55. MRR/ARR (from recurring invoices)
56. Cash flow dashboard
57. Natural language financial queries
58. AI financial summary in daily briefing
59. Report PDF export

**Tax:**
60. Tax rate configuration
61. Tax on invoices (auto-applied)
62. Tax summary report
63. Expense tax tracking
64. Tax export for filing

**Multi-Currency:**
65. Base currency setting
66. Multi-currency invoices
67. Multi-currency expenses
68. Auto exchange rates

**Payment Collection:**
69. Payment links on invoices
70. Manual payment recording
71. Partial payment tracking
72. Payment receipts

**Payroll-as-Expense:**
73. Record payroll as recurring expense
74. Contractor payment tracking
75. Payroll in financial reports

**Cross-Module:**
76. deal.won → auto-generate invoice
77. invoice.overdue → CRM contact alert + briefing
78. invoice.paid → CRM activity + deal update
79. Expense → project profitability
80. Financial summary in daily briefing

### Phase 2 — After Validation

81. Plaid live bank feed integration
82. Payment gateway integration (Stripe, Razorpay)
83. Auto-reconciliation with payment gateway
84. Receipt OCR (photo → extracted data)
85. AI bill data extraction (vendor invoice PDF → structured data)
86. Purchase orders + three-way matching
87. Bill approval workflows (team)
88. Expense approval workflows (team)
89. Cash flow forecasting (30/60/90 day projection)
90. Budget vs actual tracking
91. Project profitability reports
92. Duplicate subscription detection
93. SaaS optimization suggestions
94. Comparative reports (period vs period)
95. Department/team expense breakdown
96. Scheduled auto-reports (weekly/monthly email)
97. 1099 / contractor year-end summary
98. Refund processing
99. Customer statements

### Phase 3 — Growth

100. AI-generated monthly financial narrative
101. Vendor spend analysis + negotiation suggestions
102. Advanced cash flow forecasting (ML-based)
103. Multi-entity support (multiple companies)
104. Unrealized currency gain/loss tracking
105. Client invoice portal (web page to view/pay)
106. Audit trail and compliance logging
107. Accountant access role (read-only with journal entry access)

---

## Key Design Decisions (Updated)

1. **FULLY SELF-CONTAINED.** No QuickBooks. No Xero. No external accounting dependencies. Everything built in.

2. **Double-entry under the hood, simple on the surface.** The system does proper double-entry bookkeeping automatically. Users see invoices, expenses, and reports. Accountants can access journal entries and trial balance if they need to.

3. **Payroll is a recurring expense, not a payroll system.** Users record total payroll as a monthly expense. No tax withholding, no compliance, no pay stubs. For actual payroll processing, they use whatever they use — Rubl just records the number.

4. **CRM-to-Accounts is the killer integration.** Deal won → invoice, invoice overdue → CRM alert, payment received → deal updated. This is THE differentiator over standalone tools.

5. **AI does the boring parts.** Transaction categorization, pattern detection, anomaly flagging, reminder drafting, financial summaries. The user makes decisions; the AI handles data entry and analysis.

6. **Phase 1 payment = manual recording.** User marks invoices as paid manually. Phase 2 adds Stripe/Razorpay webhooks for automatic payment tracking. This keeps Phase 1 scope manageable while still being fully functional.

7. **Tax preparation, not tax filing.** Rubl calculates tax, tracks it, and exports data. Filing happens on government portals. This avoids jurisdiction-specific compliance nightmares while still giving users everything they need.

8. **SaaS subscription tracking addresses the 83.4 itch score directly.** AI detects recurring charges → builds inventory → flags duplicates and increases. This alone justifies the module for many users.
