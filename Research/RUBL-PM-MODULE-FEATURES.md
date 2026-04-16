# Rubl Project Management Module — Complete Feature Set

> **Date:** April 2026
> **Purpose:** AI-native project management for teams of 1-20 people. Not Jira scaled down. Not Asana with fewer features. A system where AI handles the overhead and humans focus on the work.
> **Sources:** Asana, Monday, Jira, Trello, Basecamp, ClickUp, Notion, Linear, Shortcut, Height, Plane, Taskade, Dart, Reclaim.ai, Motion + Rubl research corpus

---

## Design Principle

Research on what teams of 1-10 people actually use for PM:

**What they USE:** Simple task list with assignee + due date. Kanban board with 3-5 columns. Comments on tasks. Notifications when assigned/mentioned. That's it.

**What they TRY then ABANDON:** Complex custom fields, automations, time tracking, multiple views, Gantt charts, sprint ceremonies, dashboards, OKRs.

**What they NEVER ADOPT:** Resource management, portfolio oversight, compliance, approval workflows, workload balancing.

**The actual workflow:** One board, 3-5 columns, everyone checks it daily. Communication happens in Slack or in person. The PM tool is a shared memory, not a management system.

**The AI-native difference:** Traditional PM tools are databases that humans maintain. Rubl's PM is a system that maintains itself — AI creates tasks from meetings/emails, updates statuses from activity, detects blocked work, and generates status reports. Humans do the work; the system tracks it.

---

## The Core Interaction Model

```
TRADITIONAL PM:
  Human creates task → Human assigns it → Human updates status → Human writes status report

RUBL PM:
  Meeting happens → AI extracts action items → tasks auto-created with assignees and dates
  Work happens → AI detects progress from commits/messages/activity
  Blocker appears → AI flags it in daily briefing
  Week ends → AI generates status update from what actually happened
  
  Human approves/adjusts AI-created tasks. Human does the actual work.
  The PM system is self-maintaining.
```

---

## Feature Set

### 1. Tasks

The atomic unit. A task is something someone needs to do.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Create task (form) | Title, assignee, due date, priority, status, description. Simple form — not 20 fields. | L1 |
| Create task (chat) | "Add a task for Sarah to send the proposal by Friday" → AI creates with all fields populated | L2 |
| Create task (from email) | AI extracts action items from emails: "Sarah promised to send updated pricing" → proposed task | L2 |
| Create task (from meeting) | AI extracts action items from meeting notes/summary → proposed tasks with assignees and dates | L2 |
| Assign to person | Single assignee (Person entity — same as CRM contact and HRMS employee) | L1 |
| Due date | Date or relative ("next Friday"). AI infers from conversation when extracted. | L1 |
| Priority | Simple: Low / Medium / High / Urgent. AI suggests from context. | L1 |
| Status | Default: To Do / In Progress / Done. Customizable columns per project. | L1 |
| Description | Rich text. Supports markdown. | L1 |
| Subtasks | Break a task into smaller pieces. Simple nesting (one level, not infinite). | L1 |
| Comments | Threaded comments on tasks. @mention people. Attachments. | L1 |
| File attachments | Attach files to tasks. Stored in Rubl, not external links. | L1 |
| Labels / Tags | Color-coded tags for categorization (bug, feature, design, urgent, etc.) | L1 |
| Recurring tasks | "Weekly standup prep" — auto-creates every Monday. | L1 |
| Task from template | Reusable task templates for repeating work (e.g., "client onboarding" template creates 8 subtasks) | L1 |
| Quick capture | Keyboard shortcut anywhere in Rubl → add task fast. Just title + assign later. | L1 |
| My Tasks | Personal view: everything assigned to me across all projects. Sorted by due date. | L1 |
| Task done → event | Completing a task emits `task.completed` event. Other modules can react. | L1 |
| Overdue detection | Cron: tasks past due date → flagged. Appear in daily briefing. | L1 |
| AI task suggestions | After meetings/emails, AI suggests tasks: "It sounds like you need to send Acme a proposal. Create task?" | L2 |

### 2. Projects

A container for related tasks with a goal and timeline.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Create project | Name, description, team members, start/end date. | L1 |
| Project from template | "Client Onboarding" template → creates project with pre-built task list | L1 |
| Project from deal | `deal.won` → auto-create project from template. Tasks, timeline, team pre-populated. | L1 (cross-module) |
| Project status | Active / On Hold / Completed / Archived | L1 |
| Project members | Who's on this project. Determines who can see and gets notified. | L1 |
| Project progress | Auto-calculated: X of Y tasks complete. Progress bar. | L1 |
| Milestones | Key dates within a project. "Beta launch: April 30." | L1 |
| AI project plan | Describe a goal → AI generates a project with tasks, estimates, dependencies, milestones. User reviews and adjusts. | L2 |
| AI status update | AI generates weekly project status from: tasks completed, tasks added, blockers, upcoming milestones. User reviews. | L2 |

### 3. Views

Small teams use 2-3 views max. Don't build 15 views nobody uses.

| View | What It Shows | Level |
|------|-------------|-------|
| Board (Kanban) | Cards in columns (To Do / In Progress / Done). Drag and drop. The default view. | L1 |
| List | Table: task, assignee, due date, priority, status. Sortable, filterable. | L1 |
| Calendar | Tasks plotted on a calendar by due date. See what's due when. | L1 |
| My Tasks | Personal across-project view: everything assigned to me. | L1 |
| Timeline (Phase 2) | Gantt-style view for projects with milestones and dependencies. Only useful at 10+ tasks. | - |

### 4. Workflow & Automation

Keep it simple. Small teams don't configure complex automations — they abandon them.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Custom columns/statuses | Rename board columns per project ("Backlog / Design / Dev / Review / Done") | L1 |
| Basic notifications | Notified when: assigned a task, mentioned in comment, task due tomorrow, task overdue | L1 |
| Status change events | Moving a task emits `task.status_changed` event. Other systems can react. | L1 |
| Task completion events | Completing a task emits `task.completed`. Accounts can track billable hours. HRMS sees work done. | L1 |
| Auto-close project | When all tasks in a project are done → suggest closing the project | L1 |
| Recurring task auto-creation | Recurring tasks auto-create on schedule (weekly, monthly, etc.) | L1 |

**What's NOT here:** Complex rule-based automations, conditional branching, multi-step workflow builders. Small teams don't use these. The AI handles what automations would — detecting patterns and suggesting actions — without the user configuring rules.

### 5. Time Tracking (Optional, Lightweight)

For teams that bill clients or need overtime calculation in HRMS. Completely optional.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Log time on task | Start/stop timer or manual entry (hours spent). | L1 |
| Time per project | Total hours logged across all tasks in a project. | L1 |
| Timesheet integration | Hours logged here feed into HRMS weekly timesheet and pay calculation. | L1 (cross-module) |
| Billable hours | Tag time as billable → feeds into Accounts for client invoicing. | L1 (cross-module) |
| Time report | Hours by person, by project, by date range. | L1 |

### 6. Reporting (Minimal, AI-Generated)

Small teams don't build dashboards. They want answers.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Project progress | X of Y tasks done. Simple progress bar per project. | L1 |
| Overdue tasks | List of all overdue tasks across projects. Assignee, days overdue. | L1 |
| Workload view | Per person: how many tasks are assigned, how many overdue. Simple bar chart. | L1 |
| AI status report | "How's Project X going?" → AI generates summary from task data: completed this week, in progress, blocked, upcoming milestones. | L2 |
| Natural language queries | "What's Sarah working on?" "What's due this week?" "Show me overdue tasks on the Acme project." | L2 |
| PM data in daily briefing | "4 tasks due today. 2 overdue. Acme onboarding project 60% complete." | L1 (cross-module) |

### 7. AI-Native Features (What Makes Rubl PM Different)

These are the features that make Rubl's PM fundamentally different from Trello/Asana/Linear — not because they're flashy, but because they eliminate the overhead that makes small teams abandon PM tools.

| Feature | What It Does | Level |
|---------|-------------|-------|
| Task extraction from emails | AI reads sales emails, support emails, internal emails → extracts action items → proposes tasks with assignee + due date | L2 |
| Task extraction from meetings | After a meeting (calendar event ends), AI extracts: "Sarah to send proposal by Friday, Mike to update pricing page" → proposed tasks | L2 |
| AI project plan generation | "Plan the Acme website redesign" → AI generates: project with tasks, estimates, rough timeline. User adjusts. | L2 |
| AI status update generation | Weekly: AI writes project status from actual task movement. No human writing status reports. | L2 |
| Natural language task creation | "Add a task for Sarah to review the contract by Thursday, high priority" → parsed, created, assigned | L2 |
| Stale task detection | Task hasn't moved in 7+ days → flagged in briefing: "This task might be blocked." | L1 |
| Duplicate task detection | AI flags when two tasks look like the same thing | L2 |
| AI task prioritization suggestions | Based on due dates, dependencies, and deal urgency (cross-module): "Consider prioritizing the Acme proposal — deal is at risk." | L2 |
| Task summary in briefing | Daily briefing includes: your tasks due today, overdue items, project progress, suggested priorities | L1+L2 |

---

## Cross-Module Integration (The Rubl Advantage)

### CRM → PM

| Trigger | Action |
|---------|--------|
| `deal.won` | Auto-create project from template (e.g., "Client Onboarding") with tasks, timeline, assigned to account team |
| AI extracts action items from sales emails | Proposed tasks linked to the deal and contact |
| Deal at risk (health score drops) | Flag related project tasks as priority |

### PM → CRM

| Trigger | Action |
|---------|--------|
| Project completed (client project) | Activity logged on CRM contact record. Trigger post-project feedback request. |
| Task overdue (client-related) | Flag on deal/contact: "Delivery task overdue — may affect client relationship" |

### HRMS → PM

| Trigger | Action |
|---------|--------|
| Employee on leave | Their tasks flagged "person unavailable." Workload view updated. |
| Employee offboarded | Their tasks flagged for reassignment. |
| New hire onboarded | Onboarding checklist tasks appear in their My Tasks. |
| Timesheet hours logged (per project) | Update project time tracking and HRMS overtime calculation. |

### PM → Accounts

| Trigger | Action |
|---------|--------|
| Billable hours logged | Available for client invoicing (Accounts can pull hours into invoice line items) |
| Project completed | Trigger: any final invoice needed for this client project? |
| Project time vs budget | If project has a budget, track hours × rate against budget. Surface in briefing if over. |

### PM → Analytics

| Trigger | Action |
|---------|--------|
| Any task change | Update project dashboards, workload metrics |
| `schedule.daily_briefing` | Include: tasks due today, overdue, project progress, workload |

---

## Phasing

### Phase 1 — MVP

**Tasks:** (20 features)
1. Create task (form — title, assignee, due date, priority, status, description)
2. Create task (chat — natural language)
3. Create task (from email — AI extracts action items)
4. Create task (from meeting — AI extracts action items)
5. Assign to person (Person entity — same as CRM contact / HRMS employee)
6. Due date (absolute or relative)
7. Priority (Low / Medium / High / Urgent)
8. Status (To Do / In Progress / Done — customizable per project)
9. Description (rich text)
10. Subtasks (one level)
11. Comments (threaded, with @mentions)
12. File attachments
13. Labels / Tags
14. Recurring tasks
15. Task templates
16. Quick capture (keyboard shortcut)
17. My Tasks (personal cross-project view)
18. Task events (completed, status changed → event bus)
19. Overdue detection + briefing
20. AI task suggestions from context

**Projects:** (9 features)
21. Create project (name, description, members, dates)
22. Project from template
23. Project from deal (`deal.won` → auto-create)
24. Project status (active/hold/completed/archived)
25. Project members
26. Auto-calculated progress (X/Y tasks done)
27. Milestones
28. AI project plan generation
29. AI status update generation

**Views:** (4 views)
30. Board (Kanban) — default
31. List (table)
32. Calendar
33. My Tasks

**Workflow:** (6 features)
34. Custom columns/statuses per project
35. Basic notifications (assigned, mentioned, due, overdue)
36. Status change events → event bus
37. Task completion events → event bus
38. Auto-close project suggestion
39. Recurring task auto-creation

**Time Tracking (optional):** (5 features)
40. Log time on task
41. Time per project total
42. Timesheet → HRMS integration
43. Billable hours → Accounts integration
44. Time report

**Reporting:** (6 features)
45. Project progress bars
46. Overdue tasks list
47. Workload view (tasks per person)
48. AI status report generation
49. Natural language queries
50. PM data in daily briefing

**AI-Native:** (9 features — many overlap with Tasks above, listed separately for clarity)
51. Task extraction from emails
52. Task extraction from meetings
53. AI project plan from description
54. AI weekly status update
55. Natural language task creation
56. Stale task detection (no movement 7+ days)
57. Duplicate task detection
58. AI task prioritization (cross-module: deal urgency, deadline proximity)
59. Task summary in daily briefing

**Phase 1 Total: ~50 unique features** (some AI features are the task creation methods listed above — actual unique count is ~50 after dedup)

### Phase 2 — After Validation

60. Timeline/Gantt view
61. Task dependencies (finish-to-start)
62. Sprint/iteration support (for engineering teams that want it)
63. Story points / effort estimation
64. Burndown chart (per sprint or project)
65. GitHub integration (link commits/PRs to tasks, auto-update status)
66. Slack integration (create tasks from Slack, get notifications)
67. Project budget tracking (hours × rate vs budget)
68. Client-visible project portal (client sees their project progress)
69. Task approval workflow (task → review → approved)

### Phase 3 — Growth

70. Advanced workload balancing
71. Cross-project dependencies
72. AI auto-scheduling (Motion-style: schedule tasks to calendar based on priority + capacity)
73. AI velocity estimation (predict when project will finish based on historical pace)
74. Resource planning across projects
75. Project templates marketplace (share templates across teams)

---

## Key Design Decisions

1. **Board + List + Calendar. That's it for Phase 1.** Small teams use 2 views. Don't build Gantt, Timeline, Mind Map, Org Chart view. They won't be used. Timeline in Phase 2 when teams grow.

2. **AI task creation is THE differentiator.** Meetings happen → tasks appear. Emails arrive → action items extracted. This is what makes Rubl PM different from Trello. Not more views or fancier boards — the system populates itself.

3. **No sprint ceremonies in Phase 1.** A 5-person team doesn't need formal sprint planning, retrospectives, or velocity tracking. Simple Kanban works. Sprint support in Phase 2 for engineering teams that want it.

4. **No complex automations.** The AI IS the automation. Instead of "when status changes to Done, move to Archive column" — the AI detects patterns and suggests actions. The user doesn't configure rules; the system learns.

5. **Cross-module is why this beats Trello.** Deal won → project created. Meeting → tasks created. Task hours → HRMS timesheet → Accounts invoicing. Trello + Asana + BambooHR + QuickBooks could never.

6. **The PM tool should be invisible.** The ideal state: the user never "opens the PM module." Tasks appear from their natural workflow (emails, meetings, chat). They see what's due in their daily briefing. They mark things done. The system handles the rest.

7. **~50 features, not 100.** Appropriate for a sub-module in an AI-native platform targeting small teams. Enough to replace Trello/Asana for a 5-15 person team. Not trying to compete with Jira for 200-person engineering orgs.
