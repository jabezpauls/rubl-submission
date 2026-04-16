# Decision: Simplified Architecture for Phase 1

**Date:** 2026-03-22
**Source:** Full Parliamentary Symposium Evaluation
**Status:** Recommended (pending user approval)
**Domains Involved:** D3, D7, D9, D10, D11, D12 (Technical Cluster — unanimous)

---

## Decision

Simplify the Rubl architecture from a 5-service polyglot system to a Django-centric monolith for Phase 1.

## What Was Proposed (Original)

- Django CRM backend + React frontend
- Node.js AI Agent Service (new)
- Next.js Studio (existing)
- Next.js Showcase (not built)
- NGINX reverse proxy
- 3 PostgreSQL databases
- Inngest for event orchestration
- 5 named AI agents with orchestrator

## What Is Recommended (Simplified)

- Django CRM backend + React frontend (existing, extended)
- Celery workers for AI processing (added to Django)
- Nango for OAuth token lifecycle (Gmail/Calendar)
- Single PostgreSQL database with pg_trgm extensions
- Redis for Celery broker and caching
- Sentry for error tracking
- GitHub Actions for CI/CD

## Rationale

1. **Complexity budget exceeded 2-3x.** 113 requirements for 2-3 people is not viable.
2. **Polyglot tax.** Django + Node.js + React + Next.js x2 requires expertise across 3 runtimes, 2 ORMs, and 9 local processes.
3. **Premature distribution.** 5 services for 0 users. A single Django process handles the projected load trivially.
4. **Multi-agent architecture is premature.** Five agents = five prompts, not a service.
5. **Django has mature alternatives.** Celery replaces Inngest. Django ORM replaces Prisma. No need for a second runtime.

## Trade-offs

| Gained | Lost |
|--------|------|
| Faster time to market (one stack to manage) | Node.js AI Agent Service flexibility |
| Lower cognitive load for team | Inngest's event replay/retry features |
| One database to maintain | Separate scaling of AI processing |
| Proven Django ecosystem (Celery, 15+ years battle-tested) | Agent SDK patterns from implementation doc |

## Dissent

- Domain 3 Ship-First Dev supports the simplification
- The original architecture document makes valid points about future scalability — but scalability is a Phase 2 concern when there are paying customers

## Impact

If adopted: MVP timeline becomes 14-18 weeks (vs. speculative 10-12 weeks for the full architecture). Monthly infrastructure cost: $30-100 (vs. potentially $200+ for multi-service deployment).
