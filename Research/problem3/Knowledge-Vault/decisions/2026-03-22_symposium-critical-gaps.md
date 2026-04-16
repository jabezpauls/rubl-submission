# Decision: Critical Gaps Requiring Immediate Action

**Date:** 2026-03-22
**Source:** Full Parliamentary Symposium Evaluation
**Status:** Action required
**Domains Involved:** All 13

---

## The 10 Gaps That Could Kill This (Ranked)

| # | Gap | Severity | Owner | Action | Timeline |
|---|-----|----------|-------|--------|----------|
| 1 | **No customer validation** | CRITICAL | Founder | 20 problem interviews with SaaS sales leaders | Weeks 1-3 |
| 2 | **Scope exceeds capacity 2-3x** | CRITICAL | Founder | Accept Phase 1 scope reduction (113 -> 30-35 requirements) | Week 1 |
| 3 | **No AI evaluation framework** | HIGH | Engineering | Build eval harness: 500+ labeled emails, classification benchmarks | Week 1-2 |
| 4 | **Funded competitors with head starts** | HIGH | Founder | Competitive deep-dive on Clay, Attio, Folk, Scratchpad — understand why they won/lost | Week 2 |
| 5 | **No runway calculation** | HIGH | Founder | Calculate monthly burn and months of funding remaining | Week 1 |
| 6 | **OAuth token security gaps** | HIGH | Engineering | Encrypt tokens at rest, don't store non-sales email bodies, implement revocation | Before beta launch |
| 7 | **Gmail API dependency** | MEDIUM | Engineering | Assess Google's requirements for gmail.readonly scope at scale (CASA assessment?) | Week 3-4 |
| 8 | **Pricing unvalidated and inconsistent** | MEDIUM | Founder | Lock one pricing model; test with interview subjects | Week 2-3 |
| 9 | **GDPR/privacy for auto-capture** | MEDIUM | Founder | Legal assessment of email auto-capture in EU/Canada markets | Before international expansion |
| 10 | **Research-over-building pattern** | MEDIUM | Founder | Research moratorium until 10 paying customers | Immediate |

## The Three Things That Matter in the Next 30 Days

1. **Talk to 20 SaaS sales leaders.** Problem interviews, not demos. Validate pain, test price, understand switching trigger from HubSpot/Salesforce.

2. **Build and test 5 core prompts.** Email classification, entity extraction, deal detection, daily briefing, meeting prep. Test against 500+ real emails. Measure accuracy. This IS the product.

3. **Ship Phase 1 CRM.** Gmail auto-capture + daily briefing email + auto-populated pipeline. Nothing else.
