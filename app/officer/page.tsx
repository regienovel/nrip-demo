import Link from "next/link";
import { SAMPLE_CASES, formatGHS, relativeTime } from "@/lib/demo-data";
import { Inbox, AlertTriangle, Activity, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function OfficerDashboard() {
  const inQueue = SAMPLE_CASES.slice(0, 5);
  const highRisk = SAMPLE_CASES.filter((c) => c.riskScore >= 70);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
      <div>
        <div className="text-xs uppercase tracking-wider text-ink-500">Good morning, Akosua</div>
        <h1 className="font-display text-3xl font-semibold text-ink-900 mt-1">
          You have 14 cases in your queue today.
        </h1>
        <p className="mt-2 text-ink-600">
          Three require response by end of week. The engine flagged two new high-risk matches overnight.
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <QuickStat icon={Inbox} label="My queue" value="14" sub="3 due this week" tone="primary" />
        <QuickStat icon={AlertTriangle} label="High-risk" value={String(highRisk.length)} sub="Score ≥ 70" tone="warning" />
        <QuickStat icon={Activity} label="Awaiting reply" value="4" sub="21-day window" tone="info" />
        <QuickStat icon={Sparkles} label="Overnight flags" value="2" sub="New matches" tone="accent" />
      </div>

      {/* Natural language bar */}
      <div className="bg-gradient-to-br from-brand-primary to-brand-primary-700 rounded-xl p-6 text-white shadow-raised">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs">
              <Sparkles className="h-3 w-3" />
              Ask NRIP · self-hosted Llama 3.3 70B · text-to-query, never text-to-data
            </div>
            <h2 className="mt-3 font-display text-xl font-semibold">Ask a question in plain English</h2>
            <p className="mt-1 text-sm text-white/80">Every query runs under your authorisation scope, generates SQL you can audit, and returns results with citations.</p>
          </div>
          <Link href="/officer/query" className="shrink-0 inline-flex items-center gap-2 px-4 py-2 bg-white text-brand-primary rounded-md text-sm font-medium hover:bg-white/95">
            Open query interface <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-4 grid md:grid-cols-3 gap-2 text-xs">
          <div className="bg-white/5 border border-white/10 rounded-md p-3 hover:bg-white/10 cursor-pointer">
            "Show me top 10 businesses under-declaring in Kumasi this quarter"
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md p-3 hover:bg-white/10 cursor-pointer">
            "Revenue impact if we closed the property rate gap in Adentan"
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md p-3 hover:bg-white/10 cursor-pointer">
            "Districts with biggest MoMo merchant volume jump last quarter"
          </div>
        </div>
      </div>

      {/* My queue */}
      <div className="bg-white border border-ink-200 rounded-lg shadow-card">
        <div className="flex items-center justify-between px-5 py-4 border-b border-ink-200">
          <div>
            <h2 className="font-medium text-ink-900">My queue</h2>
            <p className="text-xs text-ink-500 mt-0.5">Ranked by risk score · Enter to open</p>
          </div>
          <Link href="/officer/cases" className="text-xs text-brand-primary font-medium inline-flex items-center gap-1">View full workbench <ArrowRight className="h-3 w-3" /></Link>
        </div>
        <div className="divide-y divide-ink-100">
          {inQueue.map((c) => (
            <Link
              key={c.id}
              href={`/officer/cases/${c.id}`}
              className="flex items-center gap-4 px-5 py-3.5 hover:bg-ink-50 transition-colors"
            >
              <RiskDial score={c.riskScore} />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <div className="font-medium text-ink-900 truncate">{c.subject.name}</div>
                  <span className="text-[10px] font-mono text-ink-400">{c.caseNumber}</span>
                </div>
                <div className="text-xs text-ink-500 truncate">{c.type} · {c.agency}</div>
              </div>
              <div className="shrink-0 text-right">
                <div className="font-mono text-sm tabular-nums text-ink-900">{formatGHS(c.revenueAtRisk, { compact: true })}</div>
                <div className="text-[10px] text-ink-400">at risk · {relativeTime(c.lastUpdated)}</div>
              </div>
              <StatusPill status={c.status} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function QuickStat({
  icon: Icon, label, value, sub, tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string; value: string; sub: string;
  tone: "primary" | "warning" | "info" | "accent";
}) {
  const toneClasses = {
    primary: "bg-brand-primary/10 text-brand-primary-800 border-brand-primary/20",
    warning: "bg-warning-bg text-warning border-warning/20",
    info: "bg-info-bg text-info border-info/20",
    accent: "bg-brand-accent/10 text-brand-accent border-brand-accent/20",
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

export function RiskDial({ score }: { score: number }) {
  const colour = score >= 80 ? "#991B1B" : score >= 60 ? "#B45309" : score >= 40 ? "#075985" : "#166534";
  const circumference = 2 * Math.PI * 16;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative h-10 w-10 shrink-0">
      <svg className="h-10 w-10 -rotate-90" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="none" stroke="#E7E5E4" strokeWidth="3" />
        <circle
          cx="20" cy="20" r="16"
          fill="none"
          stroke={colour}
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-mono font-semibold tabular-nums" style={{ color: colour }}>{score}</span>
      </div>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const labels: Record<string, { label: string; cls: string }> = {
    open: { label: "Open", cls: "pill-info" },
    in_review: { label: "In review", cls: "pill-warning" },
    notice_sent: { label: "Notice sent", cls: "pill-neutral" },
    contacted: { label: "Contacted", cls: "pill-neutral" },
    resolved_paid: { label: "Resolved", cls: "pill-success" },
    appealed: { label: "Appealed", cls: "pill-danger" },
  };
  const s = labels[status] ?? { label: status, cls: "pill-neutral" };
  return <span className={cn("pill shrink-0", s.cls)}>{s.label}</span>;
}
