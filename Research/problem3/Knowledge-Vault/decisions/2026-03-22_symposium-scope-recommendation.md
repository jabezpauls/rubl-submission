# Decision: Scope Reduction for Phase 1 MVP

**Date:** 2026-03-22
**Source:** Full Parliamentary Symposium Evaluation
**Status:** Recommended (pending user approval)
**Domains Involved:** All 13 (unanimous)

---

## Decision

Cut MVP scope from 113+ requirements across 3 products to ~30-35 requirements for CRM only.

## What Ships in Phase 1

- Google OAuth sign-up
- Gmail read integration (via Nango)
- Email classification (Claude Haiku — sales vs. not-sales)
- Entity extraction (Claude Sonnet — contacts, companies, signals)
- Auto-contact creation with pg_trgm deduplication
- Auto-activity logging linked to contacts/deals
- Basic deal detection from email signals
- Daily briefing email (Claude Sonnet, 7am cron)
- Basic meeting prep (pull context before calendar events)
- 5-minute onboarding with pipeline population spectacle
- Three-view UI: Right Now / My Deals / Search
- Confidence indicators on AI-captured data
- One-tap correction for wrong data

## What Does NOT Ship in Phase 1

- Showcase (entire product)
- Studio integration
- AI Agent Service as separate Node.js service
- Five named AI agents
- Manager fleet operator dashboard
- Signal-based forecasting
- Team/collaboration features
- Outlook/Microsoft 365 integration
- Slack integration
- Voice-to-CRM
- Contact enrichment (Clearbit/Apollo/PDL)
- All Tier 2 and Tier 3 requirements

## Rationale

1. **Complexity budget.** 2.5 people x 12 weeks = 30 person-weeks. Tier 1 alone (50+ requirements) requires 60-80 person-weeks. Must cut to fit budget.
2. **Three non-negotiables are achievable with the reduced scope.** Zero data entry, rep-first value, 5-minute onboarding — all delivered by the simplified feature set.
3. **Everything deferred is Phase 2+.** No features are being killed — they're being sequenced correctly for a 2-3 person team.
4. **Shipping something > shipping nothing.** The biggest risk is not what's excluded — it's never shipping at all.

## Phase 2 Triggers

Phase 2 features are unlocked by evidence, not by calendar:
- **Agent features:** When 10+ teams are paying and requesting more automation
- **Studio integration:** When CRM has enough contacts to make campaign targeting valuable
- **Showcase:** When CRM has revenue and the team can sustain a second product
- **Team features:** When first multi-user team deploys and reports collaboration needs
- **Outlook support:** When a qualified prospect says "we use Outlook, not Gmail"
