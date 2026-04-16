# INITIATIVE COMPASS

> Living document maintained by the Handler Agent. Updated whenever the user/developer expresses objectives, values, constraints, or non-negotiables. This is the reference frame against which ALL domain recommendations are checked.
>
> **This compass is initiative-agnostic.** It adapts to whatever project or development the Agentic Expert System is associated with. The Handler Agent populates each section through inference (Steps 1-4 of the Bootstrap Protocol) and user validation. When re-associated with a different initiative, the previous state is archived to `Knowledge-Vault/context/`.

**Last Updated:** 2026-03-22
**Status:** Active
**Initiative:** Rubl — Agent-First Revenue Intelligence Platform
**Session Reference:** Full Parliamentary Symposium Evaluation (2026-03-22)

---

## Mission

*"What is this initiative fundamentally for?"*

> **Auto-capture every sales interaction and turn it into a daily action plan — so reps sell instead of typing.**

Rubl exists to solve the principal-agent problem in CRM: the person entering data (the rep) gets zero value from doing so. Rubl flips this by making the rep the primary beneficiary — AI captures data automatically, and the manager gets clean dashboards as a side effect.

- Consensus: 92% across 78 perspectives
- Validated via: 18-document research corpus, 50+ cited sources, task taxonomy of 200+ revenue tasks

---

## Values

*"What does this initiative stand for?"*

| # | Value | Description | Evidence |
|---|-------|-------------|----------|
| 1 | **Rep-first design** | The sales rep gets more value from the system than anyone else. The CRM serves the frontline worker, not the manager. | Decision Doc: "Value to the rep FIRST"; research identifies principal-agent problem as root cause of all CRM failure |
| 2 | **Zero friction** | No manual data entry. No forms. No configuration. The system works the moment email is connected. | Three non-negotiables; 5-minute time-to-value requirement; "invisible CRM" positioning |
| 3 | **Empirical rigor** | Decisions are grounded in data, not intuition. Claims are validated, not assumed. | 50+ cited sources; self-assessed 25-35% PMF probability; explicit dissent documentation |
| 4 | **Augmentation over replacement** | AI makes humans more effective (1 rep = 5 reps), not redundant. | Rep Replacement Analysis: augmentation play selected at 25-35% success probability vs. replacement at 2-15% |
| 5 | **Simplicity as strategy** | The product wins by doing less but doing it perfectly. Feature count is a liability, not an asset. | "Boring-Perfect CRM" option; Domain 12 complexity reduction; Innovator's Dilemma positioning |

---

## Goals

*"What are we measuring?"*

| Goal | Metric | Target | Status |
|------|--------|--------|--------|
| Validate problem with real buyers | Problem interviews completed | 20 interviews | 🔴 Not started |
| Validate willingness-to-pay | Price test responses | 10 positive signals at target price | 🔴 Not started |
| Build AI eval framework | Labeled email dataset | 500+ labeled emails | 🔴 Not started |
| Measure AI accuracy | Email classification precision/recall | >95% on eval set | 🔴 Not started |
| Ship Phase 1 MVP | Working product with 10 beta users | 14-18 weeks from start | 🔴 Not started |
| First paying customers | MRR | $790/mo (1 team of 10) | 🔴 Not started |
| Product-market fit signal | Retention | 80%+ monthly retention after 3 months | 🔴 Not started |

---

## Constraints

*"What are we working within?"*

| Constraint | Details |
|-----------|---------|
| **Team Size** | **2-3 people until PMF** [stated] |
| **Budget** | *Unknown — runway calculation not documented* [gap identified by symposium] |
| **Tech Stack** | **Django 5 + DRF backend, React 18 + Vite frontend, PostgreSQL, Redis, Claude API** [stated — simplified from original polyglot proposal] |
| **Timeline** | *14-18 weeks to MVP* [inferred from symposium recommendation; original plan was 10-12 weeks] |
| **Distribution** | *Founder-led sales to SaaS sales leaders; no paid ads until PMF* [stated] |
| **Architecture** | **Monolith-first: Django + Celery + single PostgreSQL database** [recommended by symposium; original plan was polyglot 5-service] |
| **AI Cost** | *<$3/user/month in API costs to preserve margins at $79/user/month pricing* [inferred] |

---

## Non-Negotiables

*"Things we will NEVER compromise on, regardless of domain recommendations."*

1. **Zero manual data entry** — If reps still type into fields, we're just another CRM. Auto-capture is the product, not a feature.

2. **Value to the rep FIRST** — The rep gets briefings, coaching, and deal intelligence. The manager gets clean dashboards as a side effect. Never build for the manager at the rep's expense.

3. **5-minute time-to-value** — A new user connects Gmail and sees their pipeline populated within 5 minutes. No configuration wizards. No import tools. No admin setup. If setup takes longer than one session, we lose to inertia.

4. **Honest AI** — Never present AI-generated data without confidence indicators and source attribution. Never claim accuracy we haven't measured. When the AI is uncertain, it says so. Trust is the product.

---

## Quality Bar

*"The implicit standard the user/developer has set."*

| Dimension | Standard |
|-----------|----------|
| **Research** | Exceptionally high — 18 documents, 50+ sources, cross-validated statistics, explicit dissent. This is the strongest dimension. |
| **Code** | Existing Django CRM and Studio are functional. Code quality standard is "production-grade but pragmatic." |
| **Design** | Gap identified — no design system, no accessibility spec, no visual language documented. The copy/content quality is high but visual design is undefined. |
| **Architecture** | Systems thinking is strong (13-domain expert system, multi-agent concepts). Tendency toward over-architecture that must be counterbalanced with simplicity discipline. |
| **User Experience** | Conceptually strong (3-view IA, ambient/proactive/on-demand layers). Execution detail is missing (no wireframes, no interaction specs, no edge cases). |

---

## Style

*"How the user/developer thinks and builds."*

| Dimension | Pattern | Confidence |
|-----------|---------|------------|
| **Decision-making** | Research-heavy, empirically grounded, considers multiple perspectives before deciding. Tendency to continue researching past the point of diminishing returns. | High |
| **Communication** | Structured, detailed, uses frameworks and taxonomies. Values completeness over brevity. | High |
| **Risk tolerance** | Moderate — honest about probabilities (25-35% PMF), acknowledges risks, but willing to pursue ambitious vision. | Medium |
| **Trade-off bias** | Thoroughness > Speed. Understanding > Shipping. This is both a strength (deep insight) and a vulnerability (delayed execution). | High |
| **Iteration philosophy** | Plan extensively, then build. Not a "ship fast and iterate" founder — more of a "understand deeply, then build correctly" founder. | High |
| **Technical philosophy** | Systems thinker. Builds frameworks and orchestration layers. Tendency toward over-engineering that requires conscious simplification. | High |

---

## Initiative Association Log

| Date | Initiative | Action | Session Reference |
|------|-----------|--------|-------------------|
| 2026-03-22 | Rubl — Agent-First Revenue Intelligence Platform | Associated | Full Parliamentary Symposium Evaluation |
