import Link from "next/link";
import {
  HEADLINE_REVENUE,
  REVENUE_BY_STREAM,
  REVENUE_30D,
  REGIONAL_REVENUE,
  COMPLIANCE_FUNNEL,
  ALERT_FEED,
  LEAKAGE_HOTSPOTS,
  formatGHS,
  formatPct,
  relativeTime,
} from "@/lib/demo-data";
import { RevenueTrendChart, StreamBreakdownChart, ComplianceFunnelChart } from "@/components/charts";
import { KenteStrip } from "@/components/brand";
import {
  TrendingUp,
  TrendingDown,
  Info,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function MinisterOverview() {
  const ytdDelta = HEADLINE_REVENUE.ytdTotal - HEADLINE_REVENUE.ytdPriorYear;
  const vsTarget = HEADLINE_REVENUE.ytdTotal - HEADLINE_REVENUE.ytdTarget;
  const vsTargetPct = (vsTarget / HEADLINE_REVENUE.ytdTarget) * 100;

  return (
    <div>
      {/* Banner */}
      <div className="bg-gradient-to-r from-brand-primary via-brand-primary-700 to-ink-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_50%,white,transparent_40%)]" />
        <div className="max-w-7xl mx-auto px-6 py-8 relative">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-brand-secondary font-medium">National Revenue · FY {HEADLINE_REVENUE.fiscalYear}</div>
              <div className="mt-2 flex items-baseline gap-4">
                <div className="font-display text-5xl font-semibold tabular-nums">{formatGHS(HEADLINE_REVENUE.ytdTotal, { compact: true })}</div>
                <div className="inline-flex items-center gap-1.5 text-sm bg-white/10 border border-white/20 px-3 py-1 rounded-full">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {formatPct(HEADLINE_REVENUE.yoyGrowthPct)} vs 2025 baseline
                </div>
              </div>
              <div className="mt-2 text-sm text-white/80">
                {formatGHS(ytdDelta, { compact: true })} more than this time last year · {formatGHS(vsTarget, { compact: true })} ahead of target ({formatPct(vsTargetPct)})
              </div>
            </div>
            <div className="hidden md:flex flex-col items-end gap-1 text-sm">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300" />
                </span>
                <span className="text-white/90">Live data · auto-refresh 60s</span>
              </div>
              <div className="text-white/60 text-xs">Last reconciled {relativeTime(new Date(Date.now() - 4 * 60_000).toISOString())}</div>
            </div>
          </div>
        </div>
        <KenteStrip />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Headline metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard
            label="Payments today"
            value={HEADLINE_REVENUE.paymentsToday.toLocaleString()}
            sub={`${formatGHS(HEADLINE_REVENUE.paymentsValueToday, { compact: true })} in value`}
          />
          <MetricCard
            label="Open compliance cases"
            value={HEADLINE_REVENUE.complianceCasesOpen.toLocaleString()}
            sub={`${formatGHS(HEADLINE_REVENUE.complianceYieldYTD, { compact: true })} recovered YTD`}
          />
          <MetricCard
            label="Active citizens"
            value={HEADLINE_REVENUE.activeCitizens.toLocaleString()}
            sub="Ghana Card authenticated"
          />
          <MetricCard
            label="Active businesses"
            value={HEADLINE_REVENUE.activeBusinesses.toLocaleString()}
            sub="TIN-linked, cross-agency"
          />
        </div>

        {/* Trend + streams */}
        <div className="grid lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3 bg-white border border-ink-200 rounded-lg shadow-card p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-medium text-ink-900">30-day collection trend</h2>
                <p className="text-xs text-ink-500 mt-0.5">Daily gross inflow across all revenue streams · weekdays vs weekends visible</p>
              </div>
              <Link href="/minister/revenue" className="text-xs text-brand-primary font-medium inline-flex items-center gap-1 hover:gap-1.5 transition-all">
                Explore trend <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
            <RevenueTrendChart data={REVENUE_30D} />
          </div>

          <div className="lg:col-span-2 bg-white border border-ink-200 rounded-lg shadow-card p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-medium text-ink-900">Revenue by stream</h2>
                <p className="text-xs text-ink-500 mt-0.5">YTD · {HEADLINE_REVENUE.fiscalYear}</p>
              </div>
            </div>
            <StreamBreakdownChart data={REVENUE_BY_STREAM.map(s => ({ stream: s.stream, ytd: s.ytd, colour: s.colour }))} />
          </div>
        </div>

        {/* Stream detail cards */}
        <div>
          <h2 className="font-medium text-ink-900 mb-3">Per-stream performance</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {REVENUE_BY_STREAM.map((s) => {
              const pct = (s.ytd / s.target) * 100;
              const above = s.ytd >= s.target;
              return (
                <div key={s.stream} className="bg-white border border-ink-200 rounded-lg p-4 hover:shadow-card transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs text-ink-500">{s.stream}</div>
                      <div className="mt-1 font-display text-xl font-semibold tabular-nums text-ink-900">
                        {formatGHS(s.ytd, { compact: true })}
                      </div>
                    </div>
                    <div className={cn(
                      "pill",
                      s.trend >= 0 ? "pill-success" : "pill-danger"
                    )}>
                      {s.trend >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {formatPct(s.trend)}
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 bg-ink-100 rounded-full overflow-hidden">
                    <div
                      className={cn("h-full", above ? "bg-brand-primary" : "bg-warning")}
                      style={{ width: `${Math.min(pct, 100)}%`, backgroundColor: s.colour }}
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-ink-500 tabular-nums">
                    <span>Target: {formatGHS(s.target, { compact: true })}</span>
                    <span className={above ? "text-success" : "text-warning"}>{pct.toFixed(0)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Regional heatmap + funnel */}
        <div className="grid lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3 bg-white border border-ink-200 rounded-lg shadow-card p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-medium text-ink-900">Regional performance</h2>
                <p className="text-xs text-ink-500 mt-0.5">Collection vs target across all 16 regions · MMDA drill-down available</p>
              </div>
              <Link href="/minister/leakage" className="text-xs text-brand-primary font-medium inline-flex items-center gap-1">
                See hotspots <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {REGIONAL_REVENUE.map((r) => {
                const pct = r.performance;
                const bg =
                  pct >= 1.1 ? "bg-brand-primary text-white" :
                  pct >= 0.95 ? "bg-brand-primary/20 text-brand-primary-800" :
                  pct >= 0.85 ? "bg-warning/20 text-warning" :
                  "bg-danger/20 text-danger";
                return (
                  <div key={r.code} className={cn("rounded-md p-3 transition-all hover:scale-[1.02]", bg)}>
                    <div className="text-[10px] uppercase tracking-wider opacity-70">{r.code}</div>
                    <div className="text-xs font-medium truncate">{r.name}</div>
                    <div className="mt-1 text-sm font-mono tabular-nums">{formatGHS(r.ytd, { compact: true })}</div>
                    <div className="text-[10px] opacity-70">{(pct * 100).toFixed(0)}% of target</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-4 text-[10px] text-ink-500">
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-brand-primary" /> ≥110% of target</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-brand-primary/20" /> 95-110%</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-warning/20" /> 85-95%</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-danger/20" /> &lt;85%</span>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white border border-ink-200 rounded-lg shadow-card p-5">
            <div className="mb-4">
              <h2 className="font-medium text-ink-900">Compliance funnel</h2>
              <p className="text-xs text-ink-500 mt-0.5">AI-flagged → officer-adjudicated → resolved · 90-day window</p>
            </div>
            <ComplianceFunnelChart data={COMPLIANCE_FUNNEL.map(c => ({ stage: c.stage, count: c.count }))} />
            <div className="mt-4 pt-4 border-t border-ink-100 text-xs text-ink-600 flex items-start gap-2">
              <Info className="h-3.5 w-3.5 text-info shrink-0 mt-0.5" />
              <span>Write-offs require supervisor approval. Every appeal is tracked; 8.1% upheld in the citizen's favour — due process working.</span>
            </div>
          </div>
        </div>

        {/* Leakage hotspots + Alert feed */}
        <div className="grid lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3 bg-white border border-ink-200 rounded-lg shadow-card">
            <div className="flex items-start justify-between p-5 pb-3">
              <div>
                <h2 className="font-medium text-ink-900">Top leakage hotspots</h2>
                <p className="text-xs text-ink-500 mt-0.5">Estimated revenue gap · prioritised for intervention</p>
              </div>
              <Link href="/minister/leakage" className="text-xs text-brand-primary font-medium inline-flex items-center gap-1">
                View all <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="divide-y divide-ink-100">
              {LEAKAGE_HOTSPOTS.slice(0, 5).map((h) => (
                <div key={h.mmda} className="px-5 py-3 hover:bg-ink-50 flex items-start gap-4">
                  <MapPin className="h-4 w-4 text-brand-primary mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="font-medium text-ink-900 text-sm">{h.mmda}</div>
                      <div className="font-mono text-sm text-ink-900 tabular-nums shrink-0">{formatGHS(h.estimatedLeakage, { compact: true })}</div>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 text-xs text-ink-500">
                      <span>{h.region} · {h.primaryStream}</span>
                      <span className="shrink-0">{h.openCases.toLocaleString()} cases open</span>
                    </div>
                    <div className="mt-1 text-xs text-ink-600 text-pretty">{h.rootCause}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 bg-white border border-ink-200 rounded-lg shadow-card p-5">
            <h2 className="font-medium text-ink-900 mb-4">Alerts</h2>
            <div className="space-y-3">
              {ALERT_FEED.map((a) => {
                const icon =
                  a.severity === "warning" ? AlertTriangle :
                  a.severity === "success" ? CheckCircle2 : Info;
                const Icon = icon;
                const colour =
                  a.severity === "warning" ? "text-warning bg-warning-bg" :
                  a.severity === "success" ? "text-success bg-success-bg" :
                  "text-info bg-info-bg";
                return (
                  <div key={a.id} className="flex gap-3">
                    <div className={cn("h-7 w-7 rounded-md flex items-center justify-center shrink-0", colour)}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-ink-900">{a.title}</div>
                      <div className="text-xs text-ink-600 mt-0.5 text-pretty">{a.body}</div>
                      <div className="text-[10px] text-ink-400 mt-1">{a.id} · {a.at}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="metric-card">
      <div className="text-xs uppercase tracking-wider text-ink-500">{label}</div>
      <div className="mt-1 font-display text-2xl font-semibold text-ink-900 tabular-nums">{value}</div>
      <div className="mt-1 text-xs text-ink-600">{sub}</div>
    </div>
  );
}
