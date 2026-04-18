import Link from "next/link";
import { NripLogo, KenteStrip } from "@/components/brand";
import {
  ShieldCheck,
  Building2,
  Sparkles,
  Users,
  ArrowRight,
  CheckCircle2,
  Layers,
  Cpu,
  Network,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ink-50">
      <header className="bg-white border-b border-ink-200">
        <KenteStrip />
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/"><NripLogo /></Link>
          <nav className="flex items-center gap-6 text-sm text-ink-600">
            <Link href="/about" className="text-ink-900 font-medium">Why NRIP</Link>
            <Link href="/public" className="hover:text-ink-900">Transparency</Link>
            <Link href="/minister" className="px-3 py-1.5 bg-brand-primary text-white rounded-md hover:bg-brand-primary-600 transition-colors">
              Enter demo
            </Link>
          </nav>
        </div>
      </header>

      <section className="bg-dot-grid">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="text-xs uppercase tracking-[0.2em] text-brand-primary font-medium">Why NRIP</div>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-semibold tracking-tight text-ink-900 text-balance leading-tight">
            Ghana needs a revenue platform that looks like this,
            <br />
            <span className="text-brand-primary">built by Ghanaians, owned by Ghana.</span>
          </h1>
          <p className="mt-6 text-lg text-ink-700 max-w-3xl text-pretty leading-relaxed">
            Today, six separate revenue streams — tolling, property rates, permits, fines, land transactions, business fees — run on six different procurements, with six different vendors and zero interoperability. Cross-agency intelligence is impossible. Leakage compounds. Citizens are forced through parallel, incompatible portals.
            NRIP solves all of this on one platform, on one spine (the Ghana Card), with one procurement.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12 space-y-10">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink-900 mb-6">The three jobs NRIP does</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Pillar
              icon={Network}
              title="Identity spine"
              body="The Ghana Card becomes the master key. Every citizen, every business, every asset resolves to the same identity across every connected agency. No more ghost entities, no more duplicate records."
            />
            <Pillar
              icon={Cpu}
              title="AI compliance engine"
              body="Cross-agency signals flow into the engine continuously. It opens cases, cites evidence, drafts notices, and tracks outcomes. Officers decide. Citizens can appeal. Every contribution to a risk score is explainable."
            />
            <Pillar
              icon={Layers}
              title="Revenue intelligence"
              body="The Minister of Finance and every agency head sees the same numbers, reconciled to the treasury at T+0. District-level leakage hotspots, per-stream performance, compliance funnel — all on one pane of glass."
            />
          </div>
        </div>

        <div className="bg-white border border-ink-200 rounded-xl p-8 shadow-card">
          <div className="text-xs uppercase tracking-[0.2em] text-brand-primary font-medium">What makes NRIP different</div>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink-900">
            This is what "AI + revenue" looks like when it's done right.
          </h2>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <Diff title="Ghanaian-led, not Cyprus-vendor-led" body="Built by a Ghanaian founder with NHS England Federated Data Platform and Accenture Data & AI background. Sovereignty is the starting point." />
            <Diff title="Transparent, not opaque" body="Auditable baseline, published performance, open-source core, independent auditor, parliament-accessible oversight dashboard." />
            <Diff title="Platform, not custodian" body="NRIP never holds state funds. Payments route citizen → rail → agency treasury. Architectural invariant, enforced in code." />
            <Diff title="Augments, not overrides" body="AI recommends, officer decides, citizen can appeal. The unappealable-algorithm problem doesn't exist by design." />
            <Diff title="Open interoperability" body="Works alongside ITaS, ICUMS, Publican AI, Ghana.gov, GhIPSS, MoMo infrastructure. Doesn't replace; connects." />
            <Diff title="Offline resilient" body="Core billing and compliance work in districts with poor connectivity — drawn from Novvel AI's offline-first product experience." />
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-ink-900 mb-3">Technical foundation</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white border border-ink-200 rounded-lg p-5">
              <div className="font-medium text-ink-900">Self-hosted AI</div>
              <p className="mt-1 text-sm text-ink-600 text-pretty">
                Llama 3.3 70B / Qwen 2.5 72B served via vLLM on sovereign infrastructure. The model never sees raw data — it generates queries, a privileged service executes them under RLS.
              </p>
            </div>
            <div className="bg-white border border-ink-200 rounded-lg p-5">
              <div className="font-medium text-ink-900">Immutable audit</div>
              <p className="mt-1 text-sm text-ink-600 text-pretty">
                Append-only audit log with SHA-256 chained events. Nightly WORM writes to MinIO with object lock. Retention 7+ years for financial records.
              </p>
            </div>
            <div className="bg-white border border-ink-200 rounded-lg p-5">
              <div className="font-medium text-ink-900">Payment rails</div>
              <p className="mt-1 text-sm text-ink-600 text-pretty">
                MTN MoMo, Telecel Cash, AirtelTigo Money, GhIPSS bank transfer, card (Visa/Mastercard/GhLink), USSD, QR. All mocked in demo; real integrations on contract.
              </p>
            </div>
            <div className="bg-white border border-ink-200 rounded-lg p-5">
              <div className="font-medium text-ink-900">Governance</div>
              <p className="mt-1 text-sm text-ink-600 text-pretty">
                Data Protection Act 843 compliant. DPIA per module. National Cyber Security Authority partner. Security advisory board with independent members. Citizen ombudsman.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-brand-primary text-white rounded-xl p-8">
          <h2 className="font-display text-2xl font-semibold">See it for yourself</h2>
          <p className="mt-2 text-white/80 max-w-2xl">
            The demo you're about to enter is seeded with 80,000 synthetic obligations, 400,000 synthetic payments, and 3,500 synthetic compliance cases — all realistic Ghanaian data, all marked as demo at the row level.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/minister" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-brand-primary rounded-md font-medium hover:bg-white/95">
              Enter as Minister <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/officer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 border border-white/20 rounded-md font-medium hover:bg-white/15">
              Enter as Officer
            </Link>
            <Link href="/citizen" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 border border-white/20 rounded-md font-medium hover:bg-white/15">
              Enter as Citizen
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Pillar({ icon: Icon, title, body }: {
  icon: React.ComponentType<{ className?: string }>;
  title: string; body: string;
}) {
  return (
    <div className="bg-white border border-ink-200 rounded-lg p-5">
      <div className="h-10 w-10 rounded-md bg-brand-primary/10 text-brand-primary flex items-center justify-center">
        <Icon className="h-5 w-5" />
      </div>
      <div className="mt-3 font-medium text-ink-900">{title}</div>
      <p className="mt-2 text-sm text-ink-600 text-pretty leading-relaxed">{body}</p>
    </div>
  );
}

function Diff({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex gap-3">
      <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
      <div>
        <div className="font-medium text-ink-900">{title}</div>
        <p className="mt-1 text-sm text-ink-600 text-pretty">{body}</p>
      </div>
    </div>
  );
}
