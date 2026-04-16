# AI Demo Platform: Competitive Analysis

> **Date:** March 2026
> **Purpose:** Complete competitive landscape analysis of every interactive demo and demo automation platform on the market — their products, funding, pricing, AI capabilities, and where the gap is.

---

## Table of Contents

1. [Market Overview](#1-market-overview)
2. [The Competitive Map](#2-the-competitive-map)
3. [Company-by-Company Breakdown](#3-company-by-company-breakdown)
4. [Emerging AI-Native Players](#4-emerging-ai-native-players)
5. [Feature Comparison Matrix](#5-feature-comparison-matrix)
6. [Pricing Comparison](#6-pricing-comparison)
7. [AI Capability Comparison](#7-ai-capability-comparison)
8. [Funding Landscape](#8-funding-landscape)
9. [The Gap — Where Nobody Is](#9-the-gap--where-nobody-is)
10. [Strategic Implications](#10-strategic-implications)

---

## 1. Market Overview

| Metric | Value |
|--------|-------|
| **Market size (2023)** | $1.5-2.1B |
| **Projected market size (2032-33)** | $6.8-7.8B |
| **CAGR** | 14-18% |
| **Aragon Research projection (2026)** | $2.1B |
| **B2B SaaS websites with interactive demo CTA** | 18% (up 40% YoY) |
| **Interactive demo click-through rates** | 8-32% (vs 0.7-3.7% for other B2B CTAs) |
| **Gartner prediction** | By 2026, 30% of B2B sales cycles managed through digital sales rooms with demos as centerpiece |

**Key trends:**
- Gartner published a dedicated "Market Guide for Interactive Demonstration Applications" — the category is officially recognized
- AI-powered personalization and autonomous demo agents are the dominant 2025-2026 trend
- Consolidation is starting (Storylane acquired PreSkale; Tourial rebranding to Navless.ai)
- Within 12-24 months, a majority of software companies are expected to allocate budget for demo automation

---

## 2. The Competitive Map

```
                          PRICE
                    High ($50K+/yr)
                          │
          Reprise ●       │       ● Demostack
          ($55K/yr)       │         ($50-55K/yr)
                          │
     Consensus ●          │          ● TestBox
     ($12-25K/yr)         │            ($33K+/yr)
                          │
        Walnut ●          │       ● Saleo
        ($9.2K/yr)        │         ($16K+/yr)
                          │
   Tourial/Navless ●      │
   ($12K/yr)              │
                          │
     ──────────────Medium──┼───────────────────────
                          │
   Navattic ●             │        ● Storylane
   ($500/mo)              │          ($500/mo)
                          │
       Guideflow ●        │     ● HowdyGo
       ($35-599/mo)       │       ($159/mo)
                          │
        Fable ●           │
        ($40/user/mo)     │
                          │
     ──────────────Low─────┼───────────────────────
                          │
       Arcade ●           │       ● Supademo
       ($32/user/mo)      │         ($27/user/mo)
                          │
               Static ────┼──── Interactive ──── Conversational/AI
                     INTERACTIVITY & AI DEPTH
```

---

## 3. Company-by-Company Breakdown

### Tier 1: Enterprise Heavyweights

---

#### CONSENSUS — The Category Leader

| | |
|---|---|
| **Founded** | 2013 |
| **HQ** | Salt Lake City, UT |
| **Funding** | **$143M** total (8 rounds). Series C: $110M (Sumeru Equity Partners, March 2023) |
| **Pricing** | Starts ~$12K/yr. Average sales team: ~$25K/yr. Custom enterprise. |
| **Employees** | ~200 |
| **Target** | Enterprise |

**What they do:** Demo automation and Product Experience Platform. Combines pre-recorded video demos, interactive product tours, and simulated environments. Each stakeholder gets a personalized experience. Pioneered the category.

**Demo creation method:** Patented demo automation combining video + interactive tours + simulated environments. Video-first approach.

**AI features:**
- AI Vision: conversational experience merging AI chat with customized product tours
- AI-powered demo automation for marketing teams (launched 2025)
- Buyer intent data and analytics

**Notable customers:** Autodesk, Atlassian, Dell, Oracle, Salesforce, SAP, Workday, Coupa, Sage — 15 of the top 30 enterprise software companies.

**Strengths:**
- Most enterprise-proven platform in the category
- #1 on G2 for demo automation
- Most funding ($143M — more than 2x next closest)
- Deepest buyer intent data
- Half the Fortune 500 software companies use it

**Weaknesses:**
- Video-centric approach feels less interactive than HTML-capture competitors
- Higher price point
- Less suited for quick, lightweight marketing demos
- Not truly conversational — AI Vision is an add-on, not the core experience

---

#### REPRISE — The Enterprise Swiss Army Knife

| | |
|---|---|
| **Founded** | 2019 |
| **HQ** | Boston, MA |
| **Funding** | **$81M** total |
| **Pricing** | Starts ~$55K/yr ($4,500+/mo). Scales quickly with users. |
| **Employees** | ~76 |
| **Target** | Enterprise (200+ employees) |

**What they do:** Three products in one:
- **Replay** — guided screenshot-based demos
- **Replicate** — full application cloning (front-end + backend replication)
- **Reveal** — live demo overlays

**Demo creation method:** Chrome extension capture for Replay; full application cloning for Replicate; live overlay for Reveal.

**AI features:** Limited publicly available AI features compared to competitors.

**Strengths:**
- Most comprehensive demo type coverage (guided tours + full clones + live overlays)
- Enterprise-grade security
- Deep analytics and CRM integrations
- Can handle the most complex enterprise demo scenarios

**Weaknesses:**
- Very expensive ($55K/yr starting)
- Overkill for SMBs
- Less AI innovation than competitors
- Complex platform with steep learning curve

---

#### DEMOSTACK — The Clone Master

| | |
|---|---|
| **Founded** | 2020 |
| **HQ** | Tel Aviv, Israel |
| **Funding** | **~$40M+** total (Series B: $34M in 2022) |
| **Pricing** | Standard: $50-55K/yr (10 users). Pro: ~$100K/yr. Onboarding: $5-10K. Avg negotiated: ~$32K. |
| **Target** | Mid-market to enterprise presales/SE teams |

**What they do:** Patented "Cloner" technology creates fully independent demo environments that mirror your live product — 99% indistinguishable from actual product. No backend dependencies.

**Demo creation method:** Patented cloning engine captures front-end/backend interaction patterns. Creates independent replicas. Also supports sandbox and mobile demos.

**AI features:**
- AI cloning engine (auto-replicates product UIs)
- Limited conversational AI capabilities

**Notable customers:** Gainsight, Xactly, WalkMe, Yotpo, Synack, Motive.

**Strengths:**
- Most realistic demo environments in the industry
- Patented technology
- Mobile demo support
- Sandbox environments

**Weaknesses:**
- Very expensive ($50-100K/yr)
- 8-12 week setup time
- Every product update requires demo rebuild
- High maintenance burden
- Not suitable for marketing/self-serve use cases

---

### Tier 2: Well-Funded Mid-Market Players

---

#### WALNUT — The AI-Forward Challenger

| | |
|---|---|
| **Founded** | 2020 |
| **HQ** | Tel Aviv, Israel |
| **Funding** | **$56-62M** total (7 rounds). Series B: $35M. Investors: Felicis, NFX, Eight Roads. |
| **Pricing** | Lite: ~$9,200/yr. Pro: ~$20,000/yr. Enterprise: custom. Annual contracts only. |
| **Target** | Mid-market to enterprise sales teams |

**What they do:** AI-powered interactive demo platform for sales teams. Creates codeless, personalized product demos from screen captures.

**Demo creation method:** Screen capture of web applications. StoryCaptureAI lets reps click through the product while narrating with voice — AI auto-assembles the demo.

**AI features (most extensive in the category):**
- **StoryCaptureAI** — voice-narrated auto-capture; click through product while talking, AI builds the demo
- **EditsAI** — GenAI-powered bulk customization, data anonymization, translation
- **InsightsAI** — natural language analytics queries ("which demo had the highest engagement?")
- **AI Mode** — describe the demo you want in words, AI generates it on the spot

**Notable customers:** Adobe, Honeywell, Highspot, Demandbase, Meltwater.

**Strengths:**
- Most advanced AI feature set for demo *creation*
- Strong enterprise traction (Fortune 500 customers)
- Claims 34% faster deal closure
- Voice-to-demo is unique

**Weaknesses:**
- Expensive (annual contracts, $9.2K/yr minimum)
- AI features help *create* demos, but demos themselves are still static click-throughs
- Historically prohibitively priced for SMBs
- No conversational AI for the *prospect* experience

---

#### TESTBOX — The Live Sandbox Specialist

| | |
|---|---|
| **Founded** | 2021 |
| **HQ** | Boston, MA |
| **Funding** | **$24.1M** total (3 rounds). Series B: $11.4M (July 2025). Investors: Felicis, SignalFire. |
| **Pricing** | Convert: $100/user/mo (annual, 15-user minimum = $33K/yr). Startup: ~$44.7K/yr. Growth: ~$59.5K/yr. |
| **Target** | Mid-market to enterprise |

**What they do:** Live sandbox demo and POC automation. Uses AI to generate realistic, PII-free data and inject it directly into live product instances.

**Demo creation method:** Fundamentally different — uses actual live product instances (via API or account pools). AI generates realistic demo data. Pre-configures integrations.

**AI features:**
- AI-generated realistic demo data
- AI data injection into live product instances
- Automated POC environment provisioning

**Notable customers:** Intuit, Gong, Apollo, People.ai, CallRail.

**Strengths:**
- Most authentic demo experience (real product, real data)
- Eliminates "fake demo" perception
- AI-generated data is realistic and PII-free
- Great for POC automation

**Weaknesses:**
- Requires API access/integration with your product
- Expensive ($33K/yr minimum)
- 15-user minimum on paid plans
- Not suitable for marketing/website embeds
- Only works for products that can provision sandbox accounts

---

#### ARCADE — The Content Creator's Pick

| | |
|---|---|
| **Founded** | 2022 |
| **HQ** | San Francisco, CA |
| **Funding** | **$21.7M** (3 rounds). Investors: **Kleiner Perkins, Sequoia Capital**, Upfront, Foundation. |
| **Pricing** | Free: $0 (3 demos). Pro: $32/user/mo. Growth: $42.50/user/mo. Enterprise: custom (10-user min). |
| **Target** | SMB to mid-market |

**What they do:** Lightweight interactive product tours and click-through demos. Focused on simplicity, speed, and beautiful output. More polished than Loom, less complex than HTML capture.

**Demo creation method:** Screen recording with click-through interactivity. Captures clicks and creates guided walkthroughs.

**AI features:**
- AI voice engine: studio-quality narration from typed scripts (multiple languages/accents)
- AI auto-generates instructional captions from recorded clicks (reduces editing by 70%)

**Notable customers:** Carta, Sentry.

**Strengths:**
- Most accessible/affordable option for quality output
- Fastest time-to-first-demo
- Beautiful, polished output
- Best-in-class investor backing (Kleiner, Sequoia)
- Great for content marketing, docs, onboarding

**Weaknesses:**
- Less interactive than HTML-capture platforms (enhanced screen recordings)
- Not suitable for complex sales demos
- Limited analytics depth
- Not designed for enterprise presales

---

#### SALEO — The Live Overlay Innovator

| | |
|---|---|
| **Founded** | 2020 |
| **HQ** | Atlanta, GA |
| **Funding** | **$13M** (Emergence Capital, Tech Square Ventures) |
| **Pricing** | Starts ~$16K/yr. Avg ~$30K/yr. Custom quotes. |
| **Target** | Enterprise presales and sales engineering |

**What they do:** Live demo experience platform. Injects real-time, editable data overlays into your native product during live demos. In January 2026, launched a fully autonomous AI Demo Agent.

**Demo creation method:** Real-time data injection/overlay on top of your live product. AI modeling engine customizes graphs, metrics, text, images within the live app. Also launched Saleo Capture for interactive on-demand demos.

**AI features (significant — most relevant competitor):**
- **AI Demo Agent (January 2026):** Fully conversational autonomous agent delivering multi-lingual product demos 24/7. Handles real-time discovery and adapts experiences on the fly.
- AI modeling engine for data customization
- Saleo Capture for interactive/on-demand demos

**Notable customers:** SAP, Salesforce, Seismic, Clari, 6Sense.

**Strengths:**
- Unique live-overlay approach — demos always current with actual product
- **AI Demo Agent is the closest thing to what we want to build** — autonomous, conversational, 24/7
- No environment rebuilding needed
- Trusted by major enterprise logos

**Weaknesses:**
- Expensive ($16K-30K/yr)
- AI Demo Agent is brand new (January 2026) — unproven at scale
- Requires live product to be accessible during demos
- Enterprise-focused — SMBs priced out
- Saleo Capture (interactive/on-demand) is less proven

**THREAT LEVEL: HIGH — This is the most direct competitor to our vision. Their AI Demo Agent does autonomous conversational demos. However, it's bolted onto their existing overlay platform, not built AI-native from the ground up. And they're enterprise-only at $16K+/yr.**

---

### Tier 3: Capital-Efficient / SMB Players

---

#### STORYLANE — The Bootstrapped Powerhouse

| | |
|---|---|
| **Founded** | 2021 |
| **HQ** | Bengaluru, India |
| **Funding** | **~$125K-800K** (Y Combinator). Largely bootstrapped. |
| **Revenue** | **$8M ARR** (grew from $900K with under $1M in funding) |
| **Pricing** | Free: 1 demo. Starter: $40/mo. Growth: $500/mo (5-seat min). Enterprise: custom. Avg customer: ~$11.5K/yr. |
| **Employees** | ~55 |
| **Target** | SMB to enterprise |

**What they do:** Interactive demo platform supporting three capture modes: screenshots, video recording, AND HTML recording. The most versatile capture platform. Recently acquired PreSkale for presales automation.

**Demo creation method:** Only platform supporting all three capture modes (screenshot + video + HTML). Chrome extension for capture.

**AI features (mature — launched July 2023):**
- AI-powered demo creation
- AI tones and voiceovers
- AI HTML editing
- **Lily** — AI sales agent that talks to prospects conversationally within demos
- AI auto-generates demo flows

**Notable customers:** Nasdaq, Microsoft, Palo Alto Networks.

**Strengths:**
- Most capital-efficient company in the category ($900K → $8M ARR with <$1M funding)
- Most versatile capture methods
- **Lily AI agent** is a direct competitor to our conversational demo concept
- G2's 6th fastest-growing product
- Strong price-to-value ratio

**Weaknesses:**
- Growth plan's 5-seat minimum adds cost
- Less established enterprise brand
- Smaller team (~55 employees)
- Lily is an add-on to static demos, not the core experience

**THREAT LEVEL: MEDIUM-HIGH — Lily AI agent directly competes with our conversational demo vision, but it's layered onto a static demo platform rather than being the primary experience.**

---

#### NAVATTIC — The PLG Pioneer

| | |
|---|---|
| **Founded** | 2021 |
| **HQ** | New York, NY |
| **Funding** | **$5.6M** total. Y Combinator. Investors: Canvas Prime, 645 Ventures. |
| **Pricing** | Free (Starter). Starter Plus: $40/mo. Base: $500/mo. Growth: $1,000/mo. Enterprise: custom. |
| **Target** | Mid-market/enterprise marketing teams, PLG-focused companies |

**What they do:** No-code interactive demo platform focused on marketing and PLG teams. Captures HTML/CSS of web apps to create pixel-perfect clickable demos.

**Demo creation method:** Chrome extension captures HTML/CSS, including hover states, animations, dynamic UI. Desktop, mobile, and offline captures supported.

**AI features:**
- AI-generated demo scripts and suggested optimal flows
- AI interactive demos with intelligent branching
- Agentic demos driven by AI agents (voice or chat interaction)

**Notable customers:** Ramp, Citrix, Xometry, Blameless, Calm, PageUp.

**Strengths:**
- Large ecosystem (40,000+ demos built in 2025)
- Strong PLG/marketing focus
- Good integrations (Salesforce, HubSpot, Marketo, Segment, Amplitude)
- Affordable entry point
- Now has agentic demo capabilities

**Weaknesses:**
- Modest funding
- Less suited for live sales demo environments
- Screenshot-based at core — AI is an add-on layer
- Agentic demos are new/emerging, not the primary product

---

#### SUPADEMO — The Budget Champion

| | |
|---|---|
| **Founded** | 2022 |
| **HQ** | San Francisco, CA |
| **Funding** | Pre-seed (2048 Ventures). Largely bootstrapped. |
| **Pricing** | Free: $0 (5 demos). Pro: $27/creator/mo. Scale: $38/creator/mo. Enterprise: custom. |
| **Employees** | ~15 |
| **Target** | SMB and startups |

**What they do:** Lightweight interactive demo platform focused on speed and simplicity. Screenshot-based demos with AI enhancements.

**AI features:**
- AI voiceovers
- AI translations (15+ languages with one click)
- AI text annotations

**Strengths:** Most affordable paid option. Easiest to use. 15,000+ users across 80+ countries. #5 fastest-growing on G2 (2025). Transparent per-creator pricing.

**Weaknesses:** Screenshot-based only. Limited interactivity. Not suitable for complex demos. Small team. Limited integrations.

---

#### Other Notable Players

**TOURIAL / NAVLESS.AI** — $5.4M raised. Rebranding from micro-tour platform to AI-guided content discovery (Navless.ai). $12K/yr. Mid-market. Identity in flux.

**FABLE (ShareFable)** — India-based. Free to $100/creator/mo. Has Quilly AI co-pilot for generating content/themes from prompts. Early stage, less market presence.

**DEMODESK** — $10.3M raised. $59/user/mo. Not actually a demo creation tool — it's a browser-based video meeting platform for live demos with AI sales coaching. Pivoting toward AI conversation intelligence. Different category.

**HOWDYGO** — Bootstrapped. 3-person team (Sydney, Australia). $159/mo unlimited users/demos. Real HTML/CSS capture. Best value in category but no AI features and tiny team.

**GUIDEFLOW** — Paris-based. ~25 employees. Seed round from Kima Ventures. $35-599/mo. AI auto-generates steps/popups, AI avatars, translations, voiceovers. Impressive customer logos (Amplitude, DocuSign, PandaDoc) for its size.

---

## 4. Emerging AI-Native Players

These are the companies building what we want to build — autonomous AI demo agents. They're all very early.

---

#### MEETREP (Rep.ai) — The Most Direct Competitor

**What they do:** AI agent that demos your product live, 24/7. Greets prospects, shares its screen, and walks through the product in real-time with voice, live navigation, and real answers.

**How it works:**
- AI greets the prospect
- AI shares its screen showing the actual product
- AI navigates the product live while talking to the prospect
- Prospect can ask questions — AI answers in real-time
- Voice-based interaction

**Stage:** Very early. Limited public information on funding, pricing, or customer traction.

**Why it matters:** This is the closest existing product to our vision. They're building an AI that actually *conducts* the demo — voice, live product navigation, real-time conversation.

**THREAT LEVEL: HIGH — Same vision. But very early stage, and execution quality is unproven.**

---

#### PUPPYDOG.IO — AI-Generated Demo Videos

**What they do:** AI-first platform that turns static product captures into personalized, trackable demo videos at scale. Generates 10+ tailored demos for different personas automatically.

**Funding:** Pre-seed from **Andrew Ng's AI Fund** (strong AI credibility signal).

**Stage:** Pre-seed. Very early.

**Difference from our vision:** PuppyDog generates *video* demos, not conversational/interactive ones. It's an AI video factory, not a demo agent.

**THREAT LEVEL: LOW — Different product (video generation, not conversational).**

---

#### SALEO AI DEMO AGENT

**What it is:** Not a separate company — it's Saleo's new product (launched January 2026). Fully conversational autonomous agent delivering multi-lingual product demos 24/7.

**THREAT LEVEL: HIGH — Most established company (SAP, Salesforce as customers) with an AI demo agent. But it's bolted onto their enterprise overlay platform, not purpose-built. And enterprise pricing ($16K+/yr) leaves SMB/mid-market wide open.**

---

#### STORYLANE LILY

**What it is:** AI sales agent inside Storylane demos that engages prospects conversationally.

**Difference:** Lily operates *within* existing Storylane demos — it's an add-on to static demos, not the primary experience. The demo is still click-through; Lily just adds a chat layer.

**THREAT LEVEL: MEDIUM — Proven platform (Nasdaq, Microsoft customers) but Lily is a feature, not a rearchitected product.**

---

#### NAVATTIC AGENTIC DEMOS

**What it is:** Navattic's new agentic demos driven by AI agents (voice or chat). Demos that adapt with intelligent branching.

**Difference:** Built on top of Navattic's existing HTML-capture infrastructure. The AI adapts the *path* through pre-captured screens, rather than truly conducting a freeform demo.

**THREAT LEVEL: MEDIUM — Same limitation as Storylane. AI is adapting pre-built demos, not running autonomous conversations.**

---

## 5. Feature Comparison Matrix

| Feature | Consensus | Walnut | Storylane | Navattic | Reprise | Demostack | TestBox | Saleo | Arcade | Supademo |
|---------|-----------|--------|-----------|----------|---------|-----------|---------|-------|--------|----------|
| **Screenshot capture** | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ✅ |
| **HTML/CSS capture** | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Video recording** | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| **App cloning** | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Live sandbox** | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ |
| **Live overlay** | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **AI demo creation** | ❌ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **AI voiceover** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| **AI conversational agent** | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **Autonomous AI demo** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **Prospect qualification** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **CRM integration** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| **Website embed** | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ✅ |
| **Analytics** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Multi-language** | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| **Mobile demos** | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Free tier** | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

---

## 6. Pricing Comparison

### Sorted by Starting Price (Annual)

```
ENTERPRISE TIER ($30K+/yr)
────────────────────────────────────────────────────────────────
Reprise          ████████████████████████████████████  $55,000/yr
Demostack        ███████████████████████████████████   $50-55K/yr
TestBox          ██████████████████████████            $33,000/yr
Saleo            ████████████████                      $16,000/yr

MID-MARKET TIER ($5K-$15K/yr)
────────────────────────────────────────────────────────────────
Consensus        ████████████                          $12,000/yr
Tourial/Navless  ████████████                          $12,000/yr
Walnut           █████████                             $9,200/yr
Storylane        ██████                                $6,000/yr (Growth)

SMB TIER (<$5K/yr)
────────────────────────────────────────────────────────────────
HowdyGo          ██                                   $1,908/yr
Guideflow         █                                   $420/yr (starting)
Navattic          █                                   $480/yr (starting)
Storylane         █                                   $480/yr (starting)
Arcade            █                                   $384/yr/user
Fable             █                                   $480/yr/user
Supademo          █                                   $324/yr/user

FREE TIERS:
  Navattic ✅  Storylane ✅  Arcade ✅  Supademo ✅  Fable ✅
```

### Pricing Model Types

| Model | Companies | Pros/Cons |
|-------|-----------|-----------|
| **Per-seat/user** | Arcade, Supademo, Fable, TestBox, Demodesk | Predictable but punishes team growth |
| **Per-creator** | Supademo, Guideflow | Only pay for people who build demos |
| **Flat platform fee** | HowdyGo, Navattic, Storylane | Unlimited users — best for larger teams |
| **Custom/enterprise** | Consensus, Reprise, Demostack, Saleo, Walnut | Opaque pricing, requires sales call |
| **Tiered feature-gating** | Most platforms | Lock key features behind higher tiers |

### Where Our Product Would Sit

```
ENTERPRISE ($50K+)    ← Reprise, Demostack (we DON'T compete here at launch)

MID-MARKET ($5-15K)   ← Consensus, Walnut, Saleo
                      ← OUR SWEET SPOT: $3,588-9,588/yr ($299-799/mo)
                         Undercut Saleo/Walnut/Consensus significantly
                         while offering MORE (conversational AI, not static)

SMB ($300-$5K)        ← Navattic, Storylane, Arcade, Supademo
                      ← OUR ENTRY TIER: $3,588/yr ($299/mo)
                         Premium vs. SMB tools but with massively more value
```

---

## 7. AI Capability Comparison

### AI Maturity Levels

```
LEVEL 0: No AI
  └── HowdyGo, (early Reprise)

LEVEL 1: AI-Assisted Creation (AI helps BUILD demos faster)
  └── Arcade (AI captions, voiceover)
  └── Supademo (AI voiceover, translation)
  └── Fable (Quilly co-pilot)
  └── Guideflow (AI auto-gen steps, avatars)

LEVEL 2: AI-Enhanced Demos (AI makes demos smarter)
  └── Walnut (StoryCaptureAI, EditsAI, InsightsAI, AI Mode)
  └── Storylane (AI creation, tones, voiceovers, HTML editing)
  └── Navattic (AI scripts, intelligent branching)
  └── Demostack (AI cloning engine)
  └── TestBox (AI data generation)

LEVEL 3: AI Conversational Layer (AI talks to prospects within demos)
  └── Consensus (AI Vision — chat + tours)
  └── Storylane (Lily — AI agent in demos)
  └── Navattic (Agentic demos — voice/chat)

LEVEL 4: Autonomous AI Demo Agent (AI conducts the entire demo)
  └── Saleo AI Demo Agent (Jan 2026 — enterprise only)
  └── MeetRep / Rep.ai (very early stage)

LEVEL 5: AI-NATIVE DEMO PLATFORM (built from the ground up for AI demos)
  └── ??? ← NOBODY IS FULLY HERE YET
  └── THIS IS WHERE WE BUILD
```

### Critical Distinction

Every Level 3-4 player is **bolting AI onto an existing product:**

| Company | Core Product | AI Add-on |
|---------|-------------|-----------|
| Saleo | Live overlay platform → | Added AI Demo Agent in Jan 2026 |
| Storylane | Screenshot/HTML demos → | Added Lily AI agent |
| Navattic | HTML capture demos → | Added agentic demos |
| Consensus | Video demo platform → | Added AI Vision |

**None of them started with AI as the core.** They all started with a static demo tool and are retrofitting AI onto it. That means:
- The AI is constrained by the underlying architecture
- The AI can only show what was pre-captured/pre-built
- The conversation is secondary to the static demo
- The product wasn't designed for real-time, adaptive experiences

**Our advantage:** Building AI-native means the entire architecture is designed around the conversation. The AI doesn't adapt a pre-built demo — it *constructs* the demo experience in real-time based on the conversation.

---

## 8. Funding Landscape

### Total Funding by Company

```
Consensus     ████████████████████████████████████████████████  $143M
Reprise       ████████████████████████████████████              $81M
Walnut        ██████████████████████████████                    $56-62M
Demostack     █████████████████████                             ~$40M+
TestBox       ████████████████                                  $24.1M
Arcade        ██████████████                                    $21.7M
Saleo         ████████                                          $13M
Demodesk      ██████                                            $10.3M
Navattic      ███                                               $5.6M
Tourial       ███                                               $5.4M
Storylane     █                                                 <$1M
HowdyGo       (bootstrapped)
Supademo       (pre-seed)
Guideflow      (seed, undisclosed)

TOTAL CATEGORY FUNDING: ~$400-450M+
```

### Capital Efficiency Champions

| Company | Funding | ARR | Ratio |
|---------|---------|-----|-------|
| **Storylane** | <$1M | **$8M** | **8.0x+ (extraordinary)** |
| Consensus | $143M | Est. $30-50M | 0.2-0.3x |
| Walnut | $56-62M | Unknown | Unknown |

Storylane's capital efficiency is remarkable — they grew from $900K to $8M ARR with under $1M in funding. This proves you don't need Consensus-level capital to build a competitive demo platform.

---

## 9. The Gap — Where Nobody Is

### What Exists vs. What Doesn't

```
WHAT EXISTS (every player does some version of this):
  ✅ Capture product screenshots/HTML
  ✅ Build guided click-through demos
  ✅ Embed on websites
  ✅ Track analytics
  ✅ Integrate with CRMs
  ✅ AI-assisted demo creation

WHAT'S EMERGING (a few players are trying):
  ⚠️  AI conversational layer on top of static demos (Storylane Lily, Navattic agentic)
  ⚠️  Autonomous AI demo agent (Saleo — enterprise only, Jan 2026)
  ⚠️  AI voice demos (MeetRep — very early)

WHAT DOESN'T EXIST (THE GAP):
  ❌ AI-NATIVE demo platform where conversation IS the demo
  ❌ 15-minute setup — upload docs, AI demos your product
  ❌ Self-serve AI demo agent for SMB/mid-market (<$5K/yr)
  ❌ Demo agent that qualifies prospects AND conducts demo simultaneously
  ❌ Cross-platform demo data intelligence (what are prospects asking across ALL demos?)
  ❌ AI demo that learns and improves from every interaction
  ❌ Demo agent accessible to companies WITHOUT enterprise budgets
```

### The Positioning Opportunity

```
                    ENTERPRISE                SMB/MID-MARKET
                    ($16K+/yr)                (<$5K/yr)
                    ┌──────────────────┬──────────────────┐
                    │                  │                  │
   STATIC           │  Reprise         │  Navattic        │
   (click-through)  │  Demostack       │  Storylane       │
                    │  Walnut          │  Supademo        │
                    │  Consensus       │  Arcade          │
                    │                  │                  │
                    ├──────────────────┼──────────────────┤
                    │                  │                  │
   CONVERSATIONAL   │  Saleo AI Agent  │                  │
   (AI-conducted)   │  (Jan 2026)      │  ← WIDE OPEN    │
                    │                  │     NOBODY HERE  │
                    │  MeetRep         │                  │
                    │  (very early)    │                  │
                    │                  │                  │
                    └──────────────────┴──────────────────┘
                                       ↑
                                  BUILD HERE
```

**The gap is unmistakable:** Conversational AI demos at accessible pricing. Saleo has the AI Demo Agent but it's enterprise-only ($16K+/yr). MeetRep is attempting it but is very early. Nobody is offering this to the vast mid-market of B2B SaaS companies who can't afford $16K-55K/yr for demo tooling.

---

## 10. Strategic Implications

### What This Competitive Analysis Tells Us

**1. The market is validated and growing fast.**
$400M+ in venture funding, Gartner recognition, 14-18% CAGR, 18% of B2B SaaS websites with interactive demo CTAs. This is a real, growing category.

**2. AI is the battleground — but nobody is AI-native.**
Every incumbent is retrofitting AI onto existing static demo products. Their AI is constrained by their architecture. Building AI-native is a genuine structural advantage.

**3. Saleo is the most direct threat — but leaves a huge gap.**
Their AI Demo Agent (Jan 2026) is the closest to our vision, but it's enterprise-only, expensive, and bolted onto their existing overlay platform. The SMB/mid-market opportunity is wide open.

**4. Storylane proves capital efficiency works.**
$900K → $8M ARR with <$1M in funding. You don't need $143M (Consensus) to compete. You need a great product and efficient execution.

**5. Pricing gap creates opportunity.**
Enterprise tools: $16K-55K/yr. SMB tools: $324-1,908/yr. There's a gap at $3,000-10,000/yr for a product that offers *more* than SMB tools (conversational AI) at *less* than enterprise tools.

**6. The incumbents' AI is a wrapper, not a rethink.**
Walnut's AI helps *create* demos faster. Storylane's Lily *adds chat* to existing demos. Navattic's agentic demos *adapt paths* through pre-built screens. None of them reimagined the demo as a conversation from the ground up.

### Our Differentiation (Defensible)

| What Incumbents Do | What We Do |
|---|---|
| AI helps *build* static demos | AI *IS* the demo |
| Pre-capture screens, add hotspots | Upload knowledge, AI generates the experience |
| Click-through paths (linear) | Conversation-driven (adaptive) |
| Separate creation and delivery | One system: ingest knowledge → AI demos |
| Enterprise-first pricing | Mid-market accessible ($299/mo) |
| Weeks of setup | 15-minute setup |
| Static content gets stale | Knowledge base keeps demos current |
| No qualification built in | AI qualifies while demoing |

### The Killer Positioning

> **"Every demo tool makes you build the demo. We make the AI do the demo."**

Or:

> **"Upload your docs. AI demos your product. 24/7. To everyone."**

### Competitive Moat Strategy

```
SHORT-TERM MOAT (Months 1-12):
  Speed + price. Ship AI-native demo platform at $299/mo while
  incumbents charge $16K+/yr for inferior AI capabilities.

MEDIUM-TERM MOAT (Months 12-24):
  Interaction data compound. Every demo session makes the AI
  smarter. Cross-company patterns reveal what prospects always
  ask about (pricing, security, integrations). This data
  improves every customer's AI demo.

LONG-TERM MOAT (Year 2+):
  Expand from demos → onboarding → support → training.
  Become the "AI product expert" for every SaaS company.
  Companies can't leave because the AI knows their product
  better than any new employee would.
```

---

## Appendix: Source List

- Consensus $110M Series C — TechCrunch (March 2023)
- Walnut funding — Clay/Crunchbase
- Storylane $900K to $8M ARR — LinkedIn (Madhav Bhandari)
- Arcade $7.5M seed — TechCrunch (September 2022)
- TestBox $10M seed — TechCrunch (June 2022); $11.4M Series B (July 2025)
- Saleo $13M — SiliconANGLE (October 2023); AI Demo Agent launch — PR Newswire (January 2026)
- Navattic funding — Crunchbase
- PuppyDog.io AI Fund — company blog
- MeetRep — meetrep.ai/blog
- Demo automation market size — DataHorizon Research
- Aragon $2.1B projection — PR Newswire
- Gartner Market Guide for Interactive Demonstration Applications
- Pricing data — Supademo blog, SmartCue, HowdyGo comparisons, Vendr, official sites
- G2 rankings and growth data
- Individual company websites and documentation
