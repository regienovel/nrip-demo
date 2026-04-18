import Link from "next/link";
import { NripLogo, KenteStrip } from "@/components/brand";
import { formatGHS, HEADLINE_REVENUE } from "@/lib/demo-data";
import { ArrowRight, Building2, Landmark, ShieldCheck, Users, Sparkles, Activity } from "lucide-react";

const PERSONAS = [
  {
    href: "/minister",
    title: "Minister of Finance",
    subtitle: "Executive dashboard",
    description: "Single pane of glass over every naira and cedi flowing through the state's revenue rails. Real-time, drillable, defensible.",
    icon: Landmark,
    accent: "from-brand-primary to-brand-primary-700",
    highlight: `${formatGHS(HEADLINE_REVENUE.ytdTotal, { compact: true })} collected YTD`,
  },
  {
    href: "/officer",
    title: "Compliance Officer",
    subtitle: "Case workbench",
    description: "Palantir-inspired three-pane workbench. AI drafts the case; the officer decides. Every recommendation is cited, every action is audited.",
    icon: ShieldCheck,
    accent: "from-info to-info/70",
    highlight: `${HEADLINE_REVENUE.complianceCasesOpen.toLocaleString()} active cases`,
  },
  {
    href: "/citizen",
    title: "Citizen",
    subtitle: "My obligations",
    description: "Pay a property rate via MoMo. Renew a permit. Register an RFID tag. File an appeal. Plain language, six Ghanaian languages (English live), appealable everywhere.",
    icon: Users,
    accent: "from-brand-secondary to-brand-secondary-600",
    highlight: `${HEADLINE_REVENUE.activeCitizens.toLocaleString()} citizens served`,
  },
  {
    href: "/public",
    title: "Public transparency",
    subtitle: "The anti-Publican view",
    description: "Published performance vs audited baseline. Platform pledge. Open integration register. This is what it looks like when AI + revenue is done transparently.",
    icon: Activity,
    accent: "from-ink-700 to-ink-900",
    highlight: `Uptime: ${HEADLINE_REVENUE.platformUptime}%`,
  },
];

const PILLARS = [
  { icon: Building2, title: "One platform, every agency", body: "GRA, DVLA, Lands Commission, 261 MMDAs, Highways, Police, FDA, EPA — unified on the Ghana Card spine." },
  { icon: Sparkles, title: "AI augments, never overrides", body: "Self-hosted Llama 3.3 70B. The LLM never sees raw data — only schema and policy. Officers decide. Citizens can appeal." },
  { icon: ShieldCheck, title: "Platform never holds state funds", body: "Architectural invariant, enforced in code. Payments route directly from citizen to agency treasury. NRIP is rails, not custodian." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ink-50">
      {/* Top bar */}
      <header className="bg-white border-b border-ink-200">
        <KenteStrip />
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <NripLogo />
          <nav className="flex items-center gap-6 text-sm text-ink-600">
            <Link href="/about" className="hover:text-ink-900">Why NRIP</Link>
            <Link href="/public" className="hover:text-ink-900">Transparency</Link>
            <Link
              href="/minister"
              className="px-3 py-1.5 bg-brand-primary text-white rounded-md hover:bg-brand-primary-600 transition-colors"
            >
              Enter demo
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-dot-grid">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-ink-200 rounded-full text-xs text-ink-600 shadow-subtle mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary" />
              </span>
              Live demo — synthetic Ghanaian data, seeded deterministically
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-semibold tracking-tight text-ink-900 text-balance leading-[1.05]">
              Ghana's revenue, on one{" "}
              <span className="text-brand-primary">Ghanaian-led</span>{" "}
              platform.
            </h1>
            <p className="mt-6 text-lg text-ink-600 max-w-2xl text-pretty leading-relaxed">
              NRIP unifies tolls, property rates, permits, fines, and land transactions across every agency on the Ghana Card spine.
              It augments officers with AI they can audit, gives citizens a portal they can appeal through, and — unlike the alternatives — never holds state funds.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/minister" className="btn-primary">
                Enter as Minister
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/officer" className="btn-secondary">Enter as Officer</Link>
              <Link href="/citizen" className="btn-secondary">Enter as Citizen</Link>
              <Link href="/public" className="btn-secondary">Public view</Link>
            </div>
          </div>

          {/* Stats band */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatBlock label="Collected YTD" value={formatGHS(HEADLINE_REVENUE.ytdTotal, { compact: true })} sub={`+${HEADLINE_REVENUE.yoyGrowthPct}% vs 2025 baseline`} />
            <StatBlock label="Citizens served" value={HEADLINE_REVENUE.activeCitizens.toLocaleString()} sub="Ghana Card authenticated" />
            <StatBlock label="Cases resolved YTD" value={formatGHS(HEADLINE_REVENUE.complianceYieldYTD, { compact: true })} sub="Recovered via AI-flagged cases" />
            <StatBlock label="Platform uptime (90d)" value={`${HEADLINE_REVENUE.platformUptime}%`} sub="Zero tamper detections" />
          </div>
        </div>
      </section>

      {/* Persona tiles */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-ink-900">
            Tour the platform from four angles
          </h2>
          <p className="mt-2 text-ink-600">
            One codebase. Six apps (web + mobile). Every persona in a national revenue system has a purpose-built surface.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {PERSONAS.map((p) => {
            const Icon = p.icon;
            return (
              <Link
                key={p.href}
                href={p.href}
                className="group relative overflow-hidden rounded-xl bg-white border border-ink-200 p-6 hover:shadow-raised hover:border-ink-300 transition-all"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${p.accent} opacity-5 rounded-full -translate-y-1/2 translate-x-1/2`} />
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br ${p.accent} text-white`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-mono text-ink-500 bg-ink-100 px-2 py-1 rounded">
                      {p.highlight}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-ink-500 uppercase tracking-wider">{p.subtitle}</div>
                  <h3 className="mt-1 text-xl font-display font-semibold text-ink-900">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed">{p.description}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-brand-primary group-hover:gap-2.5 transition-all">
                    Open this view
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-white border-y border-ink-200">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-brand-primary font-medium">Design principles</div>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-tight text-ink-900">
              Non-negotiables, not marketing bullets
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="flex gap-4">
                  <div className="shrink-0 h-10 w-10 rounded-md bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-ink-900">{p.title}</h3>
                    <p className="mt-1 text-sm text-ink-600 leading-relaxed">{p.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-ink-900 text-ink-300">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <NripLogo variant="mono" />
            <p className="mt-3 text-sm max-w-md">
              National Revenue Intelligence Platform. Ghanaian-led. Built by the Novvel AI Foundation. A transparent alternative to opaque foreign revenue systems.
            </p>
          </div>
          <div className="flex items-center gap-6 text-xs">
            <Link href="/about" className="hover:text-white">Why NRIP</Link>
            <Link href="/public" className="hover:text-white">Transparency</Link>
            <a className="hover:text-white" href="https://github.com/regienovel/nrip-platform" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
        <KenteStrip />
      </footer>
    </div>
  );
}

function StatBlock({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-ink-500">{label}</div>
      <div className="mt-1 font-display text-3xl font-semibold text-ink-900 tabular-nums">{value}</div>
      <div className="mt-1 text-xs text-ink-600">{sub}</div>
    </div>
  );
}
