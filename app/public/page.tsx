import Link from "next/link";
import { PUBLISHED_PERFORMANCE, formatGHS, formatPct } from "@/lib/demo-data";
import {
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  ExternalLink,
  Lock,
  Activity,
  Eye,
  Users,
  ArrowRight,
} from "lucide-react";

export default function PublicOverview() {
  const p = PUBLISHED_PERFORMANCE;

  return (
    <div>
      <div className="bg-gradient-to-b from-ink-900 to-ink-800 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs text-white/80 mb-6">
            <Eye className="h-3 w-3" />
            Unauthenticated · public portal
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance leading-tight">
            Transparency is not a policy — it's an architecture.
          </h1>
          <p className="mt-4 text-lg text-white/80 max-w-2xl text-pretty">
            Every payment routed through NRIP is reconciled against an independently audited baseline.
            Every compliance action leaves an immutable audit trail. Every figure on this page is verifiable.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Revenue vs baseline */}
        <section>
          <div className="mb-6">
            <div className="text-xs uppercase tracking-[0.2em] text-brand-primary font-medium">Revenue impact</div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink-900">
              Performance against the audited baseline
            </h2>
            <p className="mt-2 text-ink-600 max-w-3xl">
              The 2025 baseline was signed off by the Office of the Auditor-General on {p.auditedBaseline.date}. It is the floor against which every claim of revenue uplift is measured.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white border border-ink-200 rounded-lg p-5 shadow-card">
              <div className="text-xs uppercase tracking-wider text-ink-500">2025 audited baseline</div>
              <div className="mt-1 font-display text-2xl font-semibold text-ink-900 tabular-nums">{formatGHS(p.auditedBaseline.total, { compact: true })}</div>
              <div className="text-xs text-ink-500 mt-1">Signed by {p.auditedBaseline.signedBy}, {p.auditedBaseline.date}</div>
            </div>
            <div className="bg-white border border-ink-200 rounded-lg p-5 shadow-card">
              <div className="text-xs uppercase tracking-wider text-ink-500">2026 YTD actual</div>
              <div className="mt-1 font-display text-2xl font-semibold text-ink-900 tabular-nums">{formatGHS(p.ytdActual, { compact: true })}</div>
              <div className="text-xs text-ink-500 mt-1">Reconciled to treasury, published daily</div>
            </div>
            <div className="bg-brand-primary border border-brand-primary rounded-lg p-5 shadow-card text-white">
              <div className="text-xs uppercase tracking-wider text-white/80">Uplift</div>
              <div className="mt-1 font-display text-2xl font-semibold tabular-nums">{formatGHS(p.ytdLift, { compact: true })}</div>
              <div className="text-xs text-white/80 mt-1">{formatPct(p.upliftPct)} vs baseline</div>
            </div>
          </div>
        </section>

        {/* Integrity metrics */}
        <section>
          <div className="mb-6">
            <div className="text-xs uppercase tracking-[0.2em] text-brand-primary font-medium">Integrity metrics</div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink-900">What a trustworthy platform looks like</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {p.integrityMetrics.map((m) => (
              <div key={m.label} className="bg-white border border-ink-200 rounded-lg p-5">
                <div className="text-sm text-ink-600">{m.label}</div>
                <div className="mt-1 font-display text-xl font-semibold text-ink-900 tabular-nums">{m.value}</div>
                {m.note && <div className="text-xs text-ink-500 mt-2 text-pretty">{m.note}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* The pledge */}
        <section className="bg-white border-2 border-brand-primary rounded-xl p-8">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-md bg-brand-primary text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h2 className="font-display text-2xl font-semibold text-ink-900">The platform pledge</h2>
              <div className="mt-4 space-y-3 text-sm text-ink-700">
                <PledgeRow text="NRIP never holds state funds. This is enforced in code — payment routing goes citizen → payment rail → agency treasury. The platform is never a custodian." />
                <PledgeRow text="AI never finalises a decision. Every compliance case is officer-adjudicated. Every citizen can appeal. The appeal rate and outcome are published here." />
                <PledgeRow text="Every query and action is audited. The audit log is append-only and cryptographically chained. Tamper detections to date: zero." />
                <PledgeRow text="Core components are open-source for public inspection. Independent baseline auditor reviews quarterly." />
                <PledgeRow text="The LLM is self-hosted and never sees raw data. It generates queries; a privileged service executes them under the officer's authorisation scope." />
                <PledgeRow text="Citizen rights are documented and visible. Data Protection Act 843 subject rights are accessible from the citizen portal." />
              </div>
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section>
          <div className="mb-6 flex items-end justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-brand-primary font-medium">Open integration register</div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink-900">Every agency that's connected</h2>
              <p className="mt-2 text-ink-600 max-w-3xl">
                Transparency starts with knowing where the data comes from. The full list of agency integrations is published and kept current.
              </p>
            </div>
            <Link href="/public/integrations" className="text-xs text-brand-primary font-medium inline-flex items-center gap-1">
              Full register <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {p.integrations.slice(0, 9).map((i) => (
              <div key={i.partner} className="bg-white border border-ink-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-ink-900">{i.partner}</div>
                  <span className={
                    i.status === "Live" ? "pill pill-success" : "pill pill-warning"
                  }>{i.status}</span>
                </div>
                <div className="text-xs text-ink-500 mt-1 text-pretty">{i.scope}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Verify CTA */}
        <section className="bg-ink-900 rounded-xl p-8 text-white flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h2 className="font-display text-2xl font-semibold">Verify any document issued by NRIP</h2>
            <p className="mt-2 text-white/80 text-sm">
              Scan the QR code on any permit, receipt, or certificate issued through NRIP. You'll see whether it's authentic, current, and properly recorded.
            </p>
          </div>
          <Link href="/public/verify" className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-white text-ink-900 rounded-md text-sm font-medium hover:bg-white/95">
            Verify a document <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}

function PledgeRow({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <CheckCircle2 className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
      <span className="text-pretty">{text}</span>
    </div>
  );
}
