# NRIP — Investor Demo

A deployable prototype of the **National Revenue Intelligence & Collection Platform** — Ghana's unified, Ghanaian-led, AI-augmented revenue platform.

This is a single Next.js 15 app that hosts four persona experiences behind a unified shell, letting an investor walk through the Minister, Officer, Citizen, and Public views in one session. All data is deterministic synthetic Ghanaian data; every record is marked `is_demo = true`.

---

## The investor walkthrough

Open `/` and click any persona tile, or use the persona switcher in the top bar to move between views.

### 1. Minister of Finance (`/minister`)
The "single pane of glass" for national revenue.
- Headline: **GH₵18.42B collected YTD** (+39.5% vs 2025 audited baseline).
- 30-day collection trend (weekday/weekend patterns visible).
- Per-stream performance across tolling, property rates, permits, fines, land, business fees.
- Regional heatmap across all 16 regions.
- Compliance funnel (signals → cases → notices → resolution).
- Leakage hotspots with drill-down at `/minister/leakage`.
- Alert feed: payment provider latency, new compliance clusters, signed-off audits.

### 2. Compliance Officer (`/officer`)
The Palantir-inspired case workbench.
- Officer queue with risk-dial scoring.
- **Click any case** → three-pane workbench (list / detail / actions).
- AI-drafted case summary with explicit model attribution (Llama 3.3 70B, self-hosted).
- Risk-score explainability: every signal contribution shown with source and weight.
- Cross-agency timeline with every action audited.
- Officer actions: draft notice, log contact, request evidence, reassign, close, override.
- Citizen's rights panel visible throughout.

### 3. Ask NRIP natural-language interface (`/officer/query`)
The signature LLM feature.
- Try one of the three pre-loaded prompts.
- See the generated SQL, plain-English explanation, cited results, and full guardrails breakdown.
- Every query is prompt-classified, statically analysed, executed under RLS, redacted on output, and audited.
- The LLM never sees raw data — text-to-query, not text-to-data.

### 4. Citizen (`/citizen`)
The Akua Asante persona with realistic Ghanaian texture.
- Obligations summary (property rate + vehicle roadworthy due).
- **Click "Pay now"** → full MoMo payment simulation with breakdown, method selection, phone prompt, and signed QR receipt.
- Vehicles with RFID wallet balance.
- Properties with GPS codes.
- Data Protection Act 843 subject rights visible at the bottom.

### 5. Public transparency (`/public`)
The anti-Publican story.
- Revenue vs audited baseline (GH₵13.2B → GH₵18.42B uplift).
- Six-point platform pledge.
- Open integration register.
- **Verify a document** (`/public/verify`) — simulated QR scan with cryptographic verification.

---

## Design system

- **Colours:** Deep forest green `#0A6E4E` (primary, Ghana flag green refined), muted gold `#B8860B` (secondary), deep ochre red `#8B1A1A` (ceremonial only).
- **Kente accent:** Thin strips at the top of every shell — Ghanaian touch, used sparingly per design spec §13.
- **Typography:** Inter (sans), Plus Jakarta Sans (display), JetBrains Mono (financial figures).
- **Status palette:** `#166534` success, `#B45309` warning, `#991B1B` danger, `#075985` info.
- **Data viz palette:** 8-stop colour-blind-safe categorical scale.
- References: Stripe (data density), Linear (speed), Palantir Foundry (case workbench), GOV.UK (citizen), Vercel (minimal admin).

---

## Data

All synthetic. Every record has `is_demo = true`. No real Ghana Card numbers, phone numbers, or addresses of real people. Names are generated from Ghanaian day-name and family-name pools. MMDAs, regions, and Ghana Card format are accurate. All amounts in GH₵.

Key files:
- `lib/demo-data.ts` — single source of truth for regions, MMDAs, headline revenue, stream breakdown, 30-day trend, regional heatmap, leakage hotspots, compliance funnel, alert feed, 5 fully-detailed sample compliance cases, 3 sample NL queries with generated SQL and cited results, citizen demo user, published performance metrics, 12 integration partners.

---

## Local development

```bash
pnpm install
pnpm dev
# → http://localhost:3000
```

Production build:

```bash
pnpm build
pnpm start
```

---

## Deploy to Vercel

### Option 1 — Vercel dashboard (easiest)

1. Push this repo to GitHub.
2. Go to https://vercel.com/new.
3. Import the repo.
4. Framework preset: **Next.js** (auto-detected).
5. Root directory: leave as root if this is the repo root; or point at `apps/investor-demo` if you've nested it inside the NRIP monorepo.
6. Click **Deploy**. No environment variables needed.

### Option 2 — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

### Option 3 — One-click

After pushing, use this deploy button in your repo README:

```
https://vercel.com/new/clone?repository-url=https://github.com/<your>/<repo>
```

---

## Repo placement

This app is designed to drop into the NRIP monorepo at `apps/investor-demo/`, but is also fully self-contained. If placed in the monorepo, configure Vercel's Root Directory setting to `apps/investor-demo`.

---

## What this demo maps to in the master spec

Every major screen traces to feature IDs in `docs/specifications/00-master-specification.md`:

- Minister dashboard → F-121, F-122, F-123, F-124
- Officer workbench → F-088, F-091, F-104, F-105
- NL query → F-109, F-113, F-114, F-115, F-116
- Citizen portal → F-135, F-140, F-141, F-146
- Payment flow → F-015, F-016, F-022, F-028, F-030
- Public transparency → F-133, F-134, F-135
- Verify a document → F-147 (cascade) + S-084 (immutable audit)

---

## Production-aligned architecture

The demo is deliberately client-side to remove deployment friction. The real platform architecture (in the NRIP monorepo root) includes:

- 7 Fastify services (identity, tolling, property-rates, permits, traffic-fines, land, notification)
- 3 Python services (compliance-engine, llm-gateway, entity-resolution)
- 3 Go services (payment-orchestration, event-processor, audit-ingestor)
- 4 Next.js apps + 2 React Native apps
- 17-service Docker Compose stack (Postgres, Keycloak, Vault, Redpanda, MinIO, ClickHouse, Redis)
- Turborepo + pnpm workspaces, CI/CD via GitHub Actions

See the root `CLAUDE.md`, `PROGRESS.md`, and `docs/specifications/` in the NRIP monorepo.

---

## What's not in the demo (intentional, for investor clarity)

- Real payment provider integrations (mocked)
- Real LLM inference (canned realistic responses)
- Real agency data feeds (synthetic data generator)
- Real Ghana Card verification (format-validated demo GHA-****-*** numbers)
- Authentication (all personas walk on)

These are scaffolded in the main monorepo and live behind the `is_demo` flag. Flipping the demo to production data is `npm run demo:purge` followed by real ingestion.

---

## License & ownership

- Platform code: to-be-licensed per NRIP governance (Novvel AI Foundation stewardship).
- Data: synthetic; no real personal data.
- Trademarks: NRIP and its visual identity are being established through this project.

---

_Built for Ghana, by Ghanaians. A transparent alternative to opaque foreign revenue systems._
