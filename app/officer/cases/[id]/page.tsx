import Link from "next/link";
import { notFound } from "next/navigation";
import { SAMPLE_CASES, formatGHS, relativeTime } from "@/lib/demo-data";
import { RiskDial, StatusPill } from "../../page";
import {
  Sparkles,
  FileText,
  Clock,
  Mail,
  User,
  Building2,
  ChevronRight,
  Phone,
  MessageSquare,
  UserCog,
  ArrowLeft,
  ShieldCheck,
  Scale,
  ExternalLink,
} from "lucide-react";

type Params = { id: string };

export default async function CaseDetailPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const c = SAMPLE_CASES.find((c) => c.id === id);
  if (!c) notFound();

  const openedAt = new Date(c.opened);
  const updatedAt = new Date(c.lastUpdated);

  return (
    <div className="min-h-[calc(100vh-56px)] grid grid-cols-1 lg:grid-cols-[320px_1fr_340px] bg-ink-50">
      {/* Left: case list preview */}
      <aside className="bg-white border-r border-ink-200 overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-ink-200 px-4 py-3 flex items-center justify-between z-10">
          <Link href="/officer/cases" className="inline-flex items-center gap-1.5 text-xs text-ink-600 hover:text-ink-900">
            <ArrowLeft className="h-3 w-3" /> Back to cases
          </Link>
          <span className="text-[10px] font-mono text-ink-400">{SAMPLE_CASES.length} in view</span>
        </div>
        <ul>
          {SAMPLE_CASES.map((item) => (
            <li key={item.id}>
              <Link
                href={`/officer/cases/${item.id}`}
                className={
                  item.id === c.id
                    ? "block px-4 py-3 bg-brand-primary/5 border-l-2 border-brand-primary"
                    : "block px-4 py-3 hover:bg-ink-50 border-l-2 border-transparent"
                }
              >
                <div className="flex items-start gap-2.5">
                  <RiskDial score={item.riskScore} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-ink-900 truncate">{item.subject.name}</div>
                    <div className="text-[11px] text-ink-500 truncate">{item.type}</div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] font-mono text-ink-400">{item.caseNumber}</span>
                      <span className="text-[10px] font-mono text-ink-700 tabular-nums">{formatGHS(item.revenueAtRisk, { compact: true })}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Centre: case detail */}
      <section className="overflow-y-auto">
        {/* Header */}
        <div className="bg-white border-b border-ink-200 px-6 py-5">
          <div className="flex items-start justify-between gap-6">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-ink-500">
                <span>{c.agency}</span>
                <ChevronRight className="h-3 w-3" />
                <span className="font-mono">{c.caseNumber}</span>
              </div>
              <div className="mt-2 flex items-center gap-3">
                {c.subject.type === "business" ? (
                  <div className="h-10 w-10 rounded-md bg-info/10 text-info flex items-center justify-center">
                    <Building2 className="h-5 w-5" />
                  </div>
                ) : (
                  <div className="h-10 w-10 rounded-md bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                    <User className="h-5 w-5" />
                  </div>
                )}
                <div>
                  <h1 className="font-display text-2xl font-semibold text-ink-900">{c.subject.name}</h1>
                  <div className="text-sm text-ink-600">{c.subject.tin ?? c.subject.ghaMasked}</div>
                </div>
              </div>
              <div className="mt-2 text-sm text-ink-700">{c.type}</div>
            </div>
            <div className="shrink-0 text-right space-y-2">
              <StatusPill status={c.status} />
              <div className="flex items-center gap-2 justify-end">
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-ink-500">Risk</div>
                  <div className="font-mono text-sm font-semibold">{c.riskScore}/100</div>
                </div>
                <RiskDial score={c.riskScore} />
              </div>
              <div className="text-xs text-ink-500">
                Opened {openedAt.toLocaleDateString("en-GB")} · Updated {relativeTime(c.lastUpdated)}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* AI summary */}
          <div className="bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5 border border-brand-primary/20 rounded-lg p-5">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-md bg-brand-primary text-white flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-medium text-ink-900">AI case summary</h2>
                  <span className="pill pill-neutral text-[10px]">Llama 3.3 70B · self-hosted</span>
                </div>
                <p className="mt-2 text-sm text-ink-800 leading-relaxed text-pretty">{c.aiSummary}</p>
                <div className="mt-4 pt-4 border-t border-brand-primary/10">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-medium text-brand-primary-800 uppercase tracking-wider">Recommended action</div>
                      <p className="mt-1 text-sm text-ink-800 text-pretty">{c.aiRecommendation}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue at risk */}
          <div className="grid grid-cols-3 gap-3">
            <div className="metric-card">
              <div className="text-xs uppercase tracking-wider text-ink-500">Revenue at risk</div>
              <div className="mt-1 font-display text-2xl font-semibold text-ink-900 tabular-nums">
                {formatGHS(c.revenueAtRisk)}
              </div>
              <div className="text-xs text-ink-500 mt-0.5">Est. incl. penalties cap</div>
            </div>
            <div className="metric-card">
              <div className="text-xs uppercase tracking-wider text-ink-500">Signals aligned</div>
              <div className="mt-1 font-display text-2xl font-semibold text-ink-900 tabular-nums">
                {c.signals.length}
              </div>
              <div className="text-xs text-ink-500 mt-0.5">Cross-agency matches</div>
            </div>
            <div className="metric-card">
              <div className="text-xs uppercase tracking-wider text-ink-500">Agency</div>
              <div className="mt-1 font-medium text-ink-900 text-base leading-tight">{c.agency}</div>
              <div className="text-xs text-ink-500 mt-0.5">{c.assignedTo}</div>
            </div>
          </div>

          {/* Signals — the explainability view */}
          <div className="bg-white border border-ink-200 rounded-lg shadow-card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-200">
              <div className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-ink-500" />
                <h2 className="font-medium text-ink-900">Evidence & signal contributions</h2>
              </div>
              <p className="mt-1 text-xs text-ink-500">
                Every case is explainable. These are the signals the engine weighed — no black box, no unappealable algorithm.
              </p>
            </div>
            <div className="divide-y divide-ink-100">
              {c.signals.map((sig) => (
                <div key={sig.name} className="px-5 py-3 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-ink-900 text-sm">{sig.name}</div>
                      <div className="text-xs font-mono text-ink-700 tabular-nums">{sig.contribution}%</div>
                    </div>
                    <div className="text-xs text-ink-500 mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <ExternalLink className="h-2.5 w-2.5" />
                        {sig.source}
                      </span>
                      <span className="mx-2 text-ink-300">·</span>
                      <span className="text-ink-700 font-mono">{sig.value}</span>
                    </div>
                    <div className="mt-1.5 h-1 bg-ink-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-primary rounded-full"
                        style={{ width: `${sig.contribution}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white border border-ink-200 rounded-lg shadow-card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-200">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-ink-500" />
                <h2 className="font-medium text-ink-900">Timeline</h2>
              </div>
              <p className="mt-1 text-xs text-ink-500">Reverse-chronological · every action audited</p>
            </div>
            <div className="p-5 space-y-4">
              {[...c.timeline].reverse().map((t, i) => (
                <div key={i} className="flex gap-3 relative">
                  <div className="shrink-0 relative z-10">
                    <div className="h-7 w-7 rounded-full bg-white border-2 border-brand-primary flex items-center justify-center">
                      <div className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                    </div>
                    {i !== c.timeline.length - 1 && (
                      <div className="absolute top-7 left-1/2 -translate-x-1/2 w-px h-full bg-ink-200" />
                    )}
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-medium text-ink-900 text-sm">{t.action}</span>
                      <span className="text-xs text-ink-500">by {t.actor}</span>
                      <span className="text-[10px] font-mono text-ink-400 ml-auto">{new Date(t.at).toLocaleString("en-GB")}</span>
                    </div>
                    {t.detail && <div className="text-xs text-ink-600 mt-0.5">{t.detail}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Right: actions */}
      <aside className="bg-white border-l border-ink-200 overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-ink-200 px-4 py-3 z-10">
          <h2 className="font-medium text-ink-900 text-sm">Officer actions</h2>
          <p className="text-xs text-ink-500">AI recommends, you decide.</p>
        </div>
        <div className="p-4 space-y-3">
          <ActionButton icon={Mail} label="Draft a notice" sub="English · editable · 21-day window" variant="primary" />
          <ActionButton icon={Phone} label="Log contact" sub="Phone · in-person · field visit" />
          <ActionButton icon={MessageSquare} label="Add officer note" sub="Attach to case audit" />
          <ActionButton icon={FileText} label="Request evidence" sub="From agency or subject" />
          <ActionButton icon={UserCog} label="Reassign / escalate" sub="To supervisor or LTU" />

          <div className="pt-3 mt-3 border-t border-ink-100 space-y-2">
            <button className="btn-secondary w-full justify-start text-xs border-success/30 text-success hover:bg-success-bg">
              Close case — resolved (paid)
            </button>
            <button className="btn-secondary w-full justify-start text-xs border-ink-200">
              Close case — officer discretion
            </button>
            <button className="btn-secondary w-full justify-start text-xs border-brand-accent/30 text-brand-accent hover:bg-brand-accent/10">
              Override AI recommendation
            </button>
          </div>

          <div className="pt-3 mt-3 border-t border-ink-100">
            <div className="text-[10px] uppercase tracking-wider text-ink-500 font-medium">Citizen's rights</div>
            <ul className="mt-2 space-y-2 text-xs text-ink-600">
              <li className="flex items-start gap-2">
                <span className="inline-block h-1 w-1 bg-brand-primary rounded-full mt-1.5 shrink-0" />
                Receives notice in plain language + local language
              </li>
              <li className="flex items-start gap-2">
                <span className="inline-block h-1 w-1 bg-brand-primary rounded-full mt-1.5 shrink-0" />
                21-day right of reply before enforcement
              </li>
              <li className="flex items-start gap-2">
                <span className="inline-block h-1 w-1 bg-brand-primary rounded-full mt-1.5 shrink-0" />
                Appeal route per RAA Act 915 §42
              </li>
              <li className="flex items-start gap-2">
                <span className="inline-block h-1 w-1 bg-brand-primary rounded-full mt-1.5 shrink-0" />
                Ombudsman escalation available
              </li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}

function ActionButton({ icon: Icon, label, sub, variant }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string; sub: string;
  variant?: "primary";
}) {
  if (variant === "primary") {
    return (
      <button className="w-full flex items-start gap-3 p-3 rounded-md bg-brand-primary text-white hover:bg-brand-primary-600 transition-colors text-left">
        <Icon className="h-4 w-4 mt-0.5 shrink-0" />
        <div>
          <div className="text-sm font-medium">{label}</div>
          <div className="text-[11px] text-white/80">{sub}</div>
        </div>
      </button>
    );
  }
  return (
    <button className="w-full flex items-start gap-3 p-3 rounded-md bg-ink-50 hover:bg-ink-100 transition-colors text-left">
      <Icon className="h-4 w-4 mt-0.5 shrink-0 text-ink-600" />
      <div>
        <div className="text-sm font-medium text-ink-900">{label}</div>
        <div className="text-[11px] text-ink-500">{sub}</div>
      </div>
    </button>
  );
}
