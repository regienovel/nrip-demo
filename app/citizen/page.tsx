import Link from "next/link";
import { CITIZEN_DEMO_USER, formatGHS } from "@/lib/demo-data";
import {
  Home,
  Car,
  Receipt,
  FileText,
  Plus,
  CreditCard,
  ShieldCheck,
  ChevronRight,
  Calendar,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function CitizenHome() {
  const u = CITIZEN_DEMO_USER;
  const outstanding = u.obligations.reduce((a, o) => a + o.amountGHS, 0);
  const dueObligations = u.obligations.filter((o) => o.status === "due");

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-ink-900">
          {greeting}, {u.firstName}.
        </h1>
        <p className="mt-1 text-ink-600">Here's what's on your plate today.</p>
      </div>

      {/* Outstanding summary */}
      {dueObligations.length > 0 && (
        <div className="bg-gradient-to-br from-brand-primary to-brand-primary-700 text-white rounded-xl p-6 shadow-raised">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-brand-secondary font-medium">You owe</div>
              <div className="mt-2 font-display text-4xl font-semibold tabular-nums">{formatGHS(outstanding)}</div>
              <div className="mt-1 text-sm text-white/80">
                Across {dueObligations.length} obligation{dueObligations.length > 1 ? "s" : ""} · earliest due {new Date(dueObligations[0].dueDate).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}
              </div>
            </div>
            <Link href={`/citizen/pay/${dueObligations[0].id}`} className="shrink-0 inline-flex items-center gap-2 px-4 py-2 bg-white text-brand-primary rounded-md text-sm font-medium hover:bg-white/95">
              Pay now <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Obligations */}
      <div className="bg-white border border-ink-200 rounded-lg shadow-card">
        <div className="px-5 py-4 border-b border-ink-200">
          <h2 className="font-medium text-ink-900">Your obligations</h2>
        </div>
        <div className="divide-y divide-ink-100">
          {u.obligations.map((o) => (
            <Link
              key={o.id}
              href={`/citizen/pay/${o.id}`}
              className="flex items-center gap-4 px-5 py-4 hover:bg-ink-50 transition-colors"
            >
              <div className={cn(
                "h-10 w-10 rounded-md flex items-center justify-center shrink-0",
                o.type.includes("Vehicle") ? "bg-info/10 text-info" : "bg-brand-primary/10 text-brand-primary"
              )}>
                {o.type.includes("Vehicle") ? <Car className="h-5 w-5" /> : <Home className="h-5 w-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-ink-900">{o.type}</div>
                <div className="text-xs text-ink-500">{o.subject}</div>
                <div className="text-[10px] text-ink-400 mt-0.5">{o.agency}</div>
              </div>
              <div className="shrink-0 text-right">
                <div className="font-display text-lg font-semibold tabular-nums text-ink-900">{formatGHS(o.amountGHS)}</div>
                <div className="text-xs text-ink-500 flex items-center gap-1 justify-end">
                  <Calendar className="h-3 w-3" />
                  Due {new Date(o.dueDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                </div>
                <span className={cn(
                  "pill mt-1 text-[10px]",
                  o.status === "due" ? "pill-warning" : "pill-info"
                )}>{o.status}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="font-medium text-ink-900 mb-3">Quick actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <QuickAction href="/citizen/permit/apply" icon={FileText} label="Apply for a permit" sub="FDA, EPA, MMDA" />
          <QuickAction href="/citizen/rfid" icon={Car} label="Register RFID" sub="Toll tag" />
          <QuickAction href="/citizen/payments" icon={Receipt} label="My receipts" sub="Payment history" />
          <QuickAction href="/citizen/dispute" icon={ShieldCheck} label="File a dispute" sub="Appeal route" />
        </div>
      </div>

      {/* Recent payments */}
      <div className="bg-white border border-ink-200 rounded-lg shadow-card">
        <div className="px-5 py-4 border-b border-ink-200">
          <h2 className="font-medium text-ink-900">Recent payments</h2>
        </div>
        <div className="divide-y divide-ink-100">
          {u.recentPayments.map((p) => (
            <div key={p.id} className="px-5 py-3 flex items-center gap-4">
              <div className="h-8 w-8 rounded-md bg-success-bg text-success flex items-center justify-center">
                <Receipt className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-ink-900">{p.for}</div>
                <div className="text-xs text-ink-500">{p.method} · {new Date(p.date).toLocaleDateString("en-GB")}</div>
              </div>
              <div className="font-mono tabular-nums text-sm text-ink-900">{formatGHS(p.amount)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Vehicles + properties */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white border border-ink-200 rounded-lg shadow-card">
          <div className="px-5 py-4 border-b border-ink-200 flex items-center justify-between">
            <h2 className="font-medium text-ink-900 flex items-center gap-2"><Car className="h-4 w-4 text-ink-500" /> Your vehicles</h2>
            <button className="text-xs text-brand-primary inline-flex items-center gap-1"><Plus className="h-3 w-3" /> Add</button>
          </div>
          {u.vehicles.map((v) => (
            <div key={v.id} className="px-5 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono text-sm text-ink-900">{v.plate}</div>
                  <div className="text-xs text-ink-500">{v.model}</div>
                </div>
                <span className={cn("pill text-[10px]", v.rfidActive ? "pill-success" : "pill-neutral")}>
                  <Zap className="h-2.5 w-2.5" /> RFID {v.rfidActive ? "active" : "inactive"}
                </span>
              </div>
              <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between">
                <span className="text-xs text-ink-500">Toll wallet</span>
                <span className="font-mono tabular-nums text-sm text-ink-900">{formatGHS(v.walletBalanceGHS)}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white border border-ink-200 rounded-lg shadow-card">
          <div className="px-5 py-4 border-b border-ink-200 flex items-center justify-between">
            <h2 className="font-medium text-ink-900 flex items-center gap-2"><Home className="h-4 w-4 text-ink-500" /> Your properties</h2>
            <button className="text-xs text-brand-primary inline-flex items-center gap-1"><Plus className="h-3 w-3" /> Register</button>
          </div>
          <div className="divide-y divide-ink-100">
            {u.properties.map((p) => (
              <div key={p.id} className="px-5 py-3">
                <div className="text-sm text-ink-900">{p.address}</div>
                <div className="text-xs text-ink-500 mt-0.5">{p.mmda} · <span className="font-mono">{p.gpsCode}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Profile card */}
      <div className="bg-ink-50 border border-ink-200 rounded-lg p-5">
        <div className="text-xs uppercase tracking-wider text-ink-500 mb-2">Your profile at a glance</div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-xs text-ink-500">Ghana Card</div>
            <div className="font-mono text-ink-900 mt-0.5">{u.ghaMasked}</div>
          </div>
          <div>
            <div className="text-xs text-ink-500">Phone</div>
            <div className="font-mono text-ink-900 mt-0.5">{u.phoneMasked}</div>
          </div>
          <div>
            <div className="text-xs text-ink-500">Email</div>
            <div className="font-mono text-ink-900 mt-0.5">{u.emailMasked}</div>
          </div>
        </div>
        <p className="mt-3 text-xs text-ink-500 text-pretty">
          You can request a Subject Access Request, data rectification, or data erasure at any time from your Privacy settings. Your rights are protected under the Data Protection Act 843.
        </p>
      </div>
    </div>
  );
}

function QuickAction({ href, icon: Icon, label, sub }: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  sub: string;
}) {
  return (
    <Link href={href} className="bg-white border border-ink-200 rounded-lg p-4 hover:shadow-card hover:border-ink-300 transition-all block">
      <div className="h-8 w-8 rounded-md bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-3">
        <Icon className="h-4 w-4" />
      </div>
      <div className="font-medium text-sm text-ink-900">{label}</div>
      <div className="text-xs text-ink-500 mt-0.5">{sub}</div>
    </Link>
  );
}
