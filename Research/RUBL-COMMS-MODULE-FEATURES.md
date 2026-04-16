# Rubl Communications Hub Module — Complete Feature Set

> **Date:** April 2026
> **Purpose:** Unified communications for small teams — email first, multi-channel later. Every conversation auto-logged to the right contact/deal/project. AI drafts, summarizes, and routes.
> **Sources:** Front, Intercom, Zendesk, HelpScout, Crisp, Missive, Superhuman, Spark, Shortwave, WhatsApp Business API, Twilio, Bird, HubSpot, Salesforce, Close CRM + Rubl research corpus

---

## Design Principle

**The fragmentation problem:** SMBs use 9 different communication channels (Salesforce research). A customer emails support, then follows up on WhatsApp, and gets treated as a new case because channels aren't connected.

**What small teams actually use:** Email is the anchor for every business globally. WhatsApp is growing fastest (90-98% open rates vs 20% for email). SMS is strong for transactional in the US. Phone calls remain essential for high-value sales. LinkedIn is critical for B2B but has no API.

**Rubl's approach:** Start with email (Gmail integration already exists in Phase 1 for CRM auto-capture). The Communications Hub is the user-facing layer on top of that same email sync — a unified inbox where all conversations are auto-linked to CRM contacts, deals, and projects. Multi-channel (WhatsApp, SMS) in Phase 2.

**The key insight from research:** The best communication features are the ones where the user doesn't switch tools. Close CRM wins because calling, SMS, and email are inside the CRM. Streak wins because CRM is inside Gmail. Rubl's advantage: communications, CRM, projects, AND finances are all in one place.

**What this is NOT:** Rubl is not a helpdesk (Zendesk/Intercom). It's not a marketing email platform (Mailchimp). It's the place where a founder/team sees ALL their business conversations in one view, auto-organized by contact and context.

---

## Feature Set

### 1. Unified Inbox

One place to see all business conversations. Not 5 tabs across Gmail, WhatsApp, and Slack.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Email inbox (Gmail sync) | All emails synced via Gmail API. Read and reply from within Rubl. | L1 |
| Conversation threading | Emails grouped by thread (same subject/reply chain). Full history visible. | L1 |
| Contact linking | Every conversation auto-linked to a CRM Person/Organization record by email address | L1 |
| Deal linking | If conversation involves a contact on an active deal → auto-linked to that deal | L1 |
| Project linking | If conversation topic matches an active project (keyword/AI detection) → linked | L2 |
| Conversation assignment | Assign a conversation to a team member. "Sarah, can you handle this?" | L1 |
| Status tracking | Open / Replied / Waiting / Closed. Simple, not a ticket system. | L1 |
| Internal notes | Add private team notes on a conversation (invisible to the external person) | L1 |
| Conversation search | Search across all conversations by keyword, contact, date range | L1 |
| Semantic search | "Find the conversation where Acme discussed timeline concerns" — meaning-based, not keyword | L2 |
| Unread / priority sorting | Unread first. AI can flag high-priority (deal-related, overdue-related) conversations. | L1+L2 |
| Filter by module | Show me: all CRM conversations / all project conversations / all invoice-related conversations | L1 |
| WhatsApp inbox (Phase 2) | WhatsApp Business API messages in the same unified view | - |
| SMS inbox (Phase 2) | Twilio SMS messages in the same unified view | - |

### 2. Email Composition & Sending

Send emails from within Rubl, through the user's own Gmail account.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Compose email | Write and send from within Rubl via Gmail API. Appears as sent from user's email, not "noreply@rubl.com" | L1 |
| Reply in thread | Reply to any conversation directly from the unified inbox | L1 |
| AI draft reply | AI drafts a reply based on: conversation history + contact context + deal context. User reviews and edits. | L2 |
| AI compose from intent | "Write a follow-up to Sarah about the proposal — friendly tone, mention the discount we discussed" → full email drafted | L2 |
| Email templates | Save reusable templates for common emails (intro, follow-up, proposal, thank you, invoice reminder) | L1 |
| Template variables | {{first_name}}, {{company}}, {{deal_name}}, {{invoice_amount}} auto-filled from entity data | L1 |
| Signature | User's email signature preserved (pulled from Gmail settings or configured in Rubl) | L1 |
| Schedule send | Write now, send at a specific time (optimal send time suggestion in Phase 2) | L1 |
| CC/BCC | Standard email fields | L1 |
| Attachments | Attach files from Rubl (invoices, documents, proposals) or upload | L1 |
| Email tracking | Open tracking and link click tracking (via tracking pixel/redirect) | L1 |
| Bulk email (from template) | Send personalized email to a list of contacts using a template. Not mass marketing — targeted communication (< 100 at a time). | L1+L2 |

### 3. AI Communication Features

AI as the communication co-pilot — drafts, summarizes, classifies, suggests.

| Feature | What It Does | Level |
|---------|-------------|-------|
| AI email drafting | Draft emails from context (see above). The flagship communication AI feature. | L2 |
| AI reply suggestions | For incoming emails: AI suggests 2-3 quick reply options (like Superhuman's Instant Reply). One-click to use. | L2 |
| Thread summarization | Long email thread → AI summarizes key points, decisions, and open items. Useful for jumping into a thread you weren't on. | L2 |
| Conversation summary on contact | AI maintains a running summary of all communication with a person: "Last discussed proposal pricing on April 10. Waiting for their response on the timeline." | L2 |
| Email classification | Incoming emails auto-classified: sales, support, internal, newsletter, spam. Used by CRM module for auto-capture. Also used here for inbox organization. | L2 |
| Tone adjustment | Write draft → "make this more formal / friendlier / more concise" → AI rewrites | L2 |
| Translation | Draft or received email → translate to/from another language | L2 |
| Follow-up detection | AI detects: "You promised to send the contract by Friday" → creates follow-up reminder task | L2 |
| Meeting request detection | AI detects: "Can we schedule a call next week?" → suggests creating a calendar event | L2 |
| Invoice request detection | AI detects: "Can you send us an invoice for the work?" → suggests creating invoice in Accounts | L2 |
| Sentiment detection | AI flags: this email sounds frustrated/negative. Surface in conversation and deal health. | L2 |

### 4. Email Sequences (Outreach Automation)

Multi-step email campaigns for sales outreach or customer follow-up. Not marketing blasts — targeted, personalized sequences.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Create sequence | Define multi-step email series: Day 1 intro, Day 3 follow-up, Day 7 value add, Day 14 last touch | L1 |
| AI-personalized steps | Each step is an AI-generated email personalized per contact (not just {{first_name}} — real personalization from CRM data) | L2 |
| Enrollment | Add contacts to a sequence manually or from a CRM filter/list | L1 |
| Auto-stop on reply | If the contact replies, they're automatically removed from the sequence | L1 |
| Pause / resume | Pause a contact's sequence (going on vacation, timing not right) | L1 |
| Sequence analytics | Open rate, reply rate, per-step performance | L1 |
| Sequence → CRM | All emails sent via sequences are logged as activities on contact records | L1 |
| Optimal send time (Phase 2) | AI determines the best time to send each email per contact based on past engagement | - |

### 5. Auto-Logging & Cross-Module Integration

Every conversation automatically creates context across the entire platform.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Auto-log emails to contacts | Every email sent/received auto-appears on the contact's activity timeline in CRM | L1 |
| Auto-log emails to deals | If email involves contacts on a deal → appears on the deal timeline | L1 |
| Auto-log emails to projects | If email relates to a project (linked contact, keyword match) → appears on project | L1+L2 |
| Notification delivery | System notifications (task assigned, deal stage change, invoice overdue, leave approved) delivered as in-app notifications and optionally email | L1 |
| Internal notifications | Cross-module notifications: "Acme deal at risk" from CRM, "payroll due in 3 days" from HRMS, "task overdue" from PM — all in one notification center | L1 |
| Notification preferences | Per-channel control: what notifications get in-app, email, or both | L1 |
| Meeting prep email | Before a scheduled meeting: AI sends you a prep brief with contact/deal context, recent conversations, suggested talking points | L2 |
| Post-meeting follow-up | After a meeting ends: AI drafts a follow-up email to attendees with summary and next steps. User reviews. | L2 |

### 6. Contact Communication History

See every interaction with a person, across all channels, in one timeline.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Full communication timeline | On any contact/person record: chronological list of ALL emails, meetings, calls, notes. Not just CRM activities — actual conversations. | L1 |
| Conversation count / stats | "You've exchanged 47 emails with Sarah. Last contact: 3 days ago. Average response time: 4 hours." | L1 |
| Relationship health indicator | Based on communication patterns: green (active, bidirectional), yellow (slowing), red (gone quiet). | L1+L2 |
| Response time tracking | Your average response time to this contact and their average response time to you | L1 |
| Last contact alert | If no communication with an important contact in X days → surface in briefing | L1 |

---

## Cross-Module Integration

### Comms → CRM

| Trigger | Action |
|---------|--------|
| Email sent/received | Auto-logged to contact timeline |
| Email involves deal contacts | Auto-logged to deal timeline |
| AI detects deal signal in email | Flags for CRM deal detection pipeline |
| AI detects competitor mention | Flags on deal record |
| AI detects sentiment shift | Updates deal health score inputs |

### Comms → PM

| Trigger | Action |
|---------|--------|
| AI extracts action item from email | Proposes task in PM module |
| AI detects meeting request | Suggests calendar event |
| Email relates to project contacts/keywords | Auto-logged to project |

### Comms → Accounts

| Trigger | Action |
|---------|--------|
| AI detects "send us an invoice" in email | Suggests creating invoice |
| Invoice overdue → reminder sent | Logged as activity on contact |
| Payment confirmation received via email | Suggests marking invoice as paid |

### Comms → HRMS

| Trigger | Action |
|---------|--------|
| Leave-related email detected (internal) | Suggests creating leave request |
| Offer letter sent | Logged on employee record |
| Notifications (leave approved, task assigned, etc.) | Delivered through notification system |

### Comms → Analytics

| Trigger | Action |
|---------|--------|
| All communication activity | Feeds into communication volume metrics, response time tracking |
| `schedule.daily_briefing` | Include: unread conversations needing response, meetings today with prep notes |

---

## Phasing

### Phase 1 — MVP

**Unified Inbox:** (12 features)
1. Email inbox (Gmail two-way sync — read and send)
2. Conversation threading
3. Auto-link conversations to CRM contacts
4. Auto-link conversations to deals
5. Conversation assignment (assign to team member)
6. Status tracking (open/replied/waiting/closed)
7. Internal notes on conversations
8. Conversation search (keyword)
9. Semantic search ("find the conversation about...")
10. Priority sorting (unread + AI-flagged important)
11. Filter by module context (sales / project / invoice-related)
12. Unread count and notification badges

**Email Composition:** (12 features)
13. Compose and send via Gmail API
14. Reply in thread
15. AI draft reply (from conversation + CRM context)
16. AI compose from intent (describe what you want → email)
17. Email templates
18. Template variables (auto-filled from entity data)
19. Signature management
20. Schedule send
21. CC/BCC
22. File attachments (including Rubl-generated invoices/docs)
23. Email open/click tracking
24. Bulk personalized email (template → contact list)

**AI Communication:** (11 features)
25. AI email drafting with full CRM context
26. AI quick reply suggestions (2-3 one-click options)
27. Thread summarization
28. Running conversation summary per contact
29. Email classification (sales/support/internal/newsletter)
30. Tone adjustment
31. Translation
32. Follow-up detection → task creation
33. Meeting request detection → calendar suggestion
34. Invoice request detection → Accounts suggestion
35. Sentiment detection → deal health

**Email Sequences:** (7 features)
36. Create multi-step email sequences
37. AI-personalized email per contact per step
38. Enrollment (manual or from CRM list)
39. Auto-stop on reply
40. Pause / resume
41. Sequence analytics (open/reply rates)
42. Sequence emails auto-logged to CRM

**Auto-Logging & Notifications:** (8 features)
43. Auto-log emails to contact timeline
44. Auto-log emails to deal timeline
45. Auto-log emails to project (AI link detection)
46. Cross-module notification center
47. Notification preferences (per-channel control)
48. AI meeting prep email (before scheduled meetings)
49. AI post-meeting follow-up draft (after meetings end)
50. System notifications (task assigned, deal changed, invoice overdue, leave approved)

**Contact Communication History:** (5 features)
51. Full communication timeline per contact
52. Conversation count / stats
53. Relationship health indicator (green/yellow/red)
54. Response time tracking (yours and theirs)
55. Last contact alert (surface silent contacts in briefing)

**Phase 1 Total: ~55 features**

### Phase 2 — After Validation

56. WhatsApp Business API integration (messages in unified inbox)
57. SMS integration (Twilio — messages in unified inbox)
58. Multi-channel conversation threading (email + WhatsApp from same person = one thread)
59. Shared inbox features (collision detection — show when teammate is replying)
60. Optimal send time per contact (AI learns from engagement patterns)
61. Email sequence A/B testing
62. Canned responses (quick replies beyond templates)
63. Conversation tagging (custom tags for filtering)
64. Auto-responder (out-of-office, auto-acknowledge)
65. Website live chat widget (embed on your site, conversations in Rubl inbox)

### Phase 3 — Growth

66. AI auto-reply for routine inquiries (Level 3 autonomy — handle common questions without human)
67. Voice/call integration (Twilio Voice — click to call, auto-log)
68. Call recording and transcription
69. AI conversation intelligence (analyze patterns across all conversations)
70. Shared conversation drafts (multiple team members edit one reply)
71. Customer satisfaction tracking (post-conversation survey)
72. Communication analytics dashboard (volume, response times, team performance)

---

## Key Design Decisions

1. **Email first, everything else later.** Gmail two-way sync is already needed for CRM auto-capture. The Communications Hub makes that same email data browseable and actionable. WhatsApp and SMS are Phase 2.

2. **NOT a helpdesk.** No ticket numbers. No SLA timers. No canned macro workflows. Small teams don't need helpdesk infrastructure — they need to see conversations in one place and reply efficiently.

3. **NOT a marketing email platform.** Bulk email is limited (<100 contacts) and personalized. For mass marketing campaigns, the Studio product handles that. Comms is for 1-to-1 and 1-to-few communication.

4. **Auto-logging is the core value, not the inbox UI.** Even if a user never opens the "Inbox" view, every email is still auto-captured to CRM contacts, deals, and projects. The inbox is a bonus — the auto-logging is the requirement.

5. **AI draft is the #1 feature.** Research shows Superhuman's Auto Drafts and Shortwave's Ghostwriter are the most-used AI features. When you open Rubl, replies to important emails are already drafted — you review and send. That's the interaction model.

6. **Conversations link to entities, not just contacts.** An email about an invoice auto-links to the invoice, the deal, and the contact. An email about a project auto-links to the project. This cross-linking is what makes the unified inbox different from just "Gmail with a skin."

7. **Notifications are cross-module.** You don't check CRM for deal alerts, HRMS for leave approvals, and PM for task assignments separately. One notification center, one briefing, one place to see everything.

8. **~55 features.** The Comms module overlaps heavily with CRM (email sync, contact linking) because they share the same email infrastructure. Many features are "the user-facing version of what CRM auto-capture already does in the background."
