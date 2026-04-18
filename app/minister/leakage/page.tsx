import Link from "next/link";
import { LEAKAGE_HOTSPOTS, formatGHS, HEADLINE_REVENUE } from "@/lib/demo-data";
import { MapPin, AlertTriangle, TrendingUp, Users } from "lucide-react";

export default function LeakagePage() {
  const totalLeakage = LEAKAGE_HOTSPOTS.reduce((a, b) => a + b.estimatedLeakage, 0);
  const totalCases = LEAKAGE_HOTSPOTS.reduce((a, b) => a + b.openCases, 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
      <div>
        <div className="text-xs uppercase tracking-wider text-ink-500">Leakage analysis</div>
        <h1 className="font-display text-3xl font-semibold text-ink-900 mt-1">Where we're leaving money on the table</h1>
        <p className="mt-2 text-ink-600 max-w-3xl">
          The AI compliance engine continuously compares cross-agency signals — MoMo patterns, deeds transfers, permit activity, satellite imagery, utility connections — against each MMDA's rate rolls and tax registers. These are the six districts where the biggest gaps are concentrated.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KeyStat label="Total estimated leakage" value={formatGHS(totalLeakage, { compact: true })} sub="across top 6 MMDAs" icon={AlertTriangle} tone="warning" />
        <KeyStat label="Cases actively worked" value={totalCases.toLocaleString()} sub="officer-adjudicated" icon={Users} tone="info" />
        <KeyStat label="Est. recoverable at 74% rate" value={formatGHS(totalLeakage * 0.74, { compact: true })} sub="per MMDA benchmark" icon={TrendingUp} tone="success" />
      </div>

      <div className="bg-white border border-ink-200 rounded-lg shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-ink-200">
          <h2 className="font-medium text-ink-900">Hotspot detail</h2>
          <p className="text-xs text-ink-500 mt-0.5">Ranked by estimated annual gap. Each row shows the root cause identified by the compliance engine and the action in progress.</p>
        </div>
        <table className="data-grid">
          <thead>
            <tr>
              <th>MMDA</th>
              <th>Region</th>
              <th>Primary stream</th>
              <th className="text-right">Est. gap</th>
              <th className="text-right">Open cases</th>
              <th>Root cause</th>
            </tr>
          </thead>
          <tbody>
            {LEAKAGE_HOTSPOTS.map((h) => (
              <tr key={h.mmda}>
                <td>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-brand-primary" />
                    <span className="font-medium">{h.mmda}</span>
                  </div>
                </td>
                <td className="text-ink-600">{h.region}</td>
                <td>
                  <span className="pill pill-neutral">{h.primaryStream}</span>
                </td>
                <td className="text-right font-mono tabular-nums">{formatGHS(h.estimatedLeakage, { compact: true })}</td>
                <td className="text-right tabular-nums">{h.openCases.toLocaleString()}</td>
                <td className="text-ink-700 max-w-md text-pretty">{h.rootCause}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-6">
        <h3 className="font-medium text-ink-900">What the engine does next</h3>
        <ol className="mt-3 space-y-2 text-sm text-ink-700">
          <li className="flex gap-3"><span className="font-mono text-xs text-brand-primary mt-0.5">01</span> Opens a compliance case per detected entity — never auto-assesses, never auto-penalises.</li>
          <li className="flex gap-3"><span className="font-mono text-xs text-brand-primary mt-0.5">02</span> Drafts a graduated-pathway notice in English + local language plug-ins, reviewed by the assigned officer.</li>
          <li className="flex gap-3"><span className="font-mono text-xs text-brand-primary mt-0.5">03</span> Delivers via SMS / WhatsApp / USSD, with a 21-day right-of-reply and clear appeal route.</li>
          <li className="flex gap-3"><span className="font-mono text-xs text-brand-primary mt-0.5">04</span> Tracks outcome and feeds it back to retrain the scoring model. Officer overrides are logged.</li>
        </ol>
        <div className="mt-4">
          <Link href="/officer/cases" className="btn-primary">See a case</Link>
        </div>
      </div>
    </div>
  );
}

function KeyStat({ label, value, sub, icon: Icon, tone }: {
  label: string; value: string; sub: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: "warning" | "info" | "success";
}) {
  const toneClasses = {
    warning: "bg-warning-bg text-warning border-warning/20",
    info: "bg-info-bg text-info border-info/20",
    success: "bg-success-bg text-success border-success/20",
  }[tone];
  return (
    <div className="metric-card">
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-wider text-ink-500">{label}</div>
        <div className={`h-7 w-7 rounded-md flex items-center justify-center border ${toneClasses}`}>
          <Icon className="h-3.5 w-3.5" />
        </div>
      </div>
      <div className="mt-1 font-display text-2xl font-semibold text-ink-900 tabular-nums">{value}</div>
      <div className="mt-1 text-xs text-ink-600">{sub}</div>
    </div>
  );
}
