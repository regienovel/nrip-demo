import { REVENUE_BY_STREAM, REVENUE_30D, HEADLINE_REVENUE, formatGHS, formatPct } from "@/lib/demo-data";
import { RevenueTrendChart } from "@/components/charts";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RevenueExplorer() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
      <div>
        <div className="text-xs uppercase tracking-wider text-ink-500">Revenue explorer</div>
        <h1 className="font-display text-3xl font-semibold text-ink-900 mt-1">Every cedi, traceable to source</h1>
        <p className="mt-2 text-ink-600 max-w-3xl">
          Drill into any stream, any region, any MMDA, any agency, any time window. Export for Parliamentary briefing, Auditor-General review, or internal planning. Each cell is reconciled to the treasury at T+0.
        </p>
      </div>

      <div className="bg-white border border-ink-200 rounded-lg shadow-card p-5">
        <h2 className="font-medium text-ink-900 mb-3">30-day national trend</h2>
        <RevenueTrendChart data={REVENUE_30D} />
      </div>

      <div className="space-y-4">
        <h2 className="font-medium text-ink-900">Per-stream breakdown</h2>
        {REVENUE_BY_STREAM.map((s) => {
          const pct = (s.ytd / s.target) * 100;
          const above = s.ytd >= s.target;
          return (
            <div key={s.stream} className="bg-white border border-ink-200 rounded-lg p-5 shadow-card">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded" style={{ background: s.colour }} />
                    <h3 className="font-medium text-ink-900">{s.stream}</h3>
                    <span className={cn("pill", s.trend >= 0 ? "pill-success" : "pill-danger")}>
                      {s.trend >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {formatPct(s.trend)}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs text-ink-500">YTD collected</div>
                      <div className="font-display text-xl font-semibold tabular-nums text-ink-900">{formatGHS(s.ytd, { compact: true })}</div>
                    </div>
                    <div>
                      <div className="text-xs text-ink-500">Target</div>
                      <div className="font-display text-xl font-semibold tabular-nums text-ink-600">{formatGHS(s.target, { compact: true })}</div>
                    </div>
                    <div>
                      <div className="text-xs text-ink-500">Performance</div>
                      <div className={cn("font-display text-xl font-semibold tabular-nums", above ? "text-success" : "text-warning")}>
                        {pct.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 h-2 bg-ink-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${Math.min(pct, 120)}%`, background: s.colour }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
