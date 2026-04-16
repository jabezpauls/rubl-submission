# USER MODEL

> Living document that tracks the user/developer's decision patterns, preferences, and style. Updated automatically when the user approves, rejects, corrects, or expresses preferences. This model enables the system to predict what the user would want and surface only relevant recommendations.

**Last Updated:** 2026-03-22
**Status:** Active — initial observations from research corpus analysis
**Observations:** 18 (from research document analysis)

---

## Decision Patterns

*"How does the user/developer weigh trade-offs?"*

| Pattern | Evidence | Confidence |
|---------|----------|------------|
| Favors thoroughness over speed | 18 research documents produced before building; research continued after Decision Doc said "Build" | High |
| Favors structural understanding over surface-level fixes | Principal-agent problem diagnosis; 13-domain expert system; task taxonomy of 200+ tasks | High |
| Considers multiple perspectives before committing | Built an expert system with 78 perspectives; includes dissenting views in research | High |
| Self-aware about risks and probabilities | 25-35% PMF self-assessment; documents risks explicitly; honest about competition | High |
| Ambitious scope with difficulty constraining | Three-product platform, five named agents, 113+ requirements — despite 2-3 person team | High |
| Values augmentation over replacement | Explicitly chose "augmentation" (1 rep = 5 reps) over "replacement" plays | High |

---

## Approval Signals

*"What does the user/developer say yes to?"*

| Approved | Date | Context | What This Reveals |
|----------|------|---------|-------------------|
| Full parliamentary symposium evaluation | 2026-03-22 | Requested comprehensive 13-domain evaluation of all research | Values external validation and structured critique of their work |
| Expert system as analytical framework | 2026-03-06+ | Built and deployed a 13-domain expert system for development decisions | Trusts structured, multi-perspective analytical frameworks |
| Storing findings in comprehensive markdown | 2026-03-22 | Explicitly requested all findings saved to md file | Values documentation and persistent knowledge capture |

---

## Rejection Signals

*"What does the user/developer say no to? (These reveal values more than approvals.)"*

| Rejected | Date | Context | What This Reveals |
|----------|------|---------|-------------------|
| *Awaiting observations from direct interaction* | | | |

---

## Correction Patterns

*"What does the user/developer change? (These reveal the quality bar.)"*

| Corrected From | Corrected To | Date | What This Reveals |
|----------------|-------------|------|-------------------|
| *Awaiting observations* | | | |

---

## Communication Preferences

| Aspect | Observed Preference | Confidence |
|--------|-------------------|------------|
| **Detail Level** | High — requests comprehensive analysis, not summaries | High |
| **Format** | Structured markdown with tables, sections, and clear hierarchy | High |
| **Decision Format** | Prefers seeing trade-offs and multiple options before deciding | Medium |
| **Question Tolerance** | Low — prefers systems that infer and validate rather than ask questions | Medium (inferred from expert system design philosophy) |

---

## Quality Axes

*"What does 'good' mean to this user/developer?"*

| Quality Dimension | Inferred Standard | Evidence |
|-------------------|-------------------|----------|
| Research depth | Exceptionally high — 50+ sources, cross-validated, dissent included | 18 research documents |
| Structural thinking | Very high — taxonomies, frameworks, expert systems, multi-perspective analysis | 13-domain system, task taxonomy, implementation approaches comparison |
| Intellectual honesty | High — acknowledges risks, includes dissent, self-assesses PMF probability honestly | 25-35% PMF, "graveyard of AI CRMs" acknowledged |
| Scope discipline | Low — tendency to expand scope (3 products, 5 agents, 113 requirements) despite constraints (2-3 people) | Platform Requirements doc vs team size |
| Execution speed | Unknown — research is prolific but shipping velocity is not yet observed | Gap |

---

## Anti-Preferences

*"Things the user/developer consistently dislikes or avoids."*

- Generic, template-style outputs that could apply to any project
- Over-consultation (too many questions, not enough inference)
- Shallow analysis that doesn't get to root causes
- Surface-level feature comparisons without structural insight
- CRM-as-surveillance framing (strong aversion to manager-first design)

---

## Prediction Confidence

*"How well can the system predict user/developer decisions?"*

- **Current accuracy:** Untested — 0 direct predictions made
- **Target:** >70% accuracy after 10 observations
- **Key prediction:** User will value the symposium findings but may resist the scope-cutting recommendations due to attachment to the three-product vision. Confidence: Medium.
