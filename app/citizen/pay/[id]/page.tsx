"use client";

import { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CITIZEN_DEMO_USER, formatGHS } from "@/lib/demo-data";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Loader2,
  QrCode,
  Shield,
  Download,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const METHODS = [
  { key: "momo_mtn", label: "MTN MoMo", tag: "Most common", colour: "bg-[#FFCB05]", text: "text-[#1A1A1A]" },
  { key: "momo_telecel", label: "Telecel Cash", colour: "bg-[#E60000]", text: "text-white" },
  { key: "momo_airtel", label: "AirtelTigo Money", colour: "bg-[#004EA8]", text: "text-white" },
  { key: "bank", label: "Bank transfer", sub: "GhIPSS", colour: "bg-ink-900", text: "text-white" },
  { key: "card", label: "Card", sub: "Visa / Mastercard / GhLink", colour: "bg-brand-primary", text: "text-white" },
];

type Step = "confirm" | "method" | "phone" | "authorising" | "prompt" | "success";

export default function PayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const obligation = CITIZEN_DEMO_USER.obligations.find((o) => o.id === id);
  if (!obligation) notFound();

  const [step, setStep] = useState<Step>("confirm");
  const [method, setMethod] = useState(METHODS[0]);

  function startPayment() {
    setStep("authorising");
    setTimeout(() => setStep("prompt"), 1100);
  }

  function confirmPin() {
    setStep("authorising");
    setTimeout(() => setStep("success"), 1400);
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <Link href="/citizen" className="inline-flex items-center gap-1.5 text-sm text-ink-600 hover:text-ink-900 mb-4">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to home
      </Link>

      {/* Stepper */}
      <div className="mb-6 flex items-center gap-2 text-xs">
        {(["confirm", "method", "success"] as const).map((s, i) => {
          const active = step === s || (step === "success" && s === "success") ||
            (step === "method" && s === "method") || (step === "prompt" && s === "method") ||
            (step === "authorising" && s === "method");
          const complete =
            (s === "confirm" && step !== "confirm") ||
            (s === "method" && step === "success");
          return (
            <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
              <div className={cn(
                "h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-semibold",
                complete ? "bg-brand-primary text-white" :
                active ? "bg-brand-primary text-white" : "bg-ink-200 text-ink-500"
              )}>
                {complete ? <CheckCircle2 className="h-3 w-3" /> : i + 1}
              </div>
              <span className={cn(
                "capitalize",
                active || complete ? "text-ink-900 font-medium" : "text-ink-500"
              )}>
                {s === "confirm" ? "Review" : s === "method" ? "Pay" : "Receipt"}
              </span>
              {i < 2 && <div className="flex-1 h-px bg-ink-200" />}
            </div>
          );
        })}
      </div>

      {/* Content card */}
      <div className="bg-white border border-ink-200 rounded-xl shadow-card overflow-hidden">
        {step === "confirm" && (
          <div className="p-6 space-y-5">
            <div>
              <div className="text-xs uppercase tracking-wider text-ink-500">{obligation.agency}</div>
              <h1 className="font-display text-2xl font-semibold text-ink-900 mt-1">{obligation.type}</h1>
              <p className="text-sm text-ink-600 mt-1">{obligation.subject}</p>
            </div>

            {obligation.breakdown && (
              <div className="bg-ink-50 rounded-lg p-4">
                <div className="text-xs font-medium text-ink-500 uppercase tracking-wider mb-2">Breakdown</div>
                <div className="space-y-1.5">
                  {obligation.breakdown.map((b) => (
                    <div key={b.label} className="flex justify-between text-sm">
                      <span className="text-ink-700">{b.label}</span>
                      <span className="font-mono tabular-nums text-ink-900">{formatGHS(b.amount)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-ink-200 flex justify-between items-baseline">
                  <span className="text-sm font-medium text-ink-700">Total due</span>
                  <span className="font-display text-2xl font-semibold tabular-nums text-ink-900">{formatGHS(obligation.amountGHS)}</span>
                </div>
              </div>
            )}

            <div className="bg-info-bg border border-info/20 rounded-md p-3 flex gap-2 text-xs text-info">
              <Shield className="h-4 w-4 shrink-0 mt-0.5" />
              <p className="text-ink-800">
                <span className="font-medium">NRIP never holds your payment.</span> Funds route directly from your chosen rail into the {obligation.agency} treasury account at T+0. You can verify this at any time on the Public Transparency portal.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setStep("method")} className="btn-primary flex-1">Continue to pay</button>
              <button className="btn-secondary">Set up a payment plan</button>
              <button className="btn-ghost">Dispute</button>
            </div>
          </div>
        )}

        {step === "method" && (
          <div className="p-6 space-y-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-ink-900">Choose a payment method</h2>
              <p className="text-sm text-ink-600 mt-1">You're paying {formatGHS(obligation.amountGHS)}.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {METHODS.map((m) => (
                <button
                  key={m.key}
                  onClick={() => setMethod(m)}
                  className={cn(
                    "text-left p-4 border rounded-lg transition-all",
                    method.key === m.key
                      ? "border-brand-primary ring-2 ring-brand-primary/20 bg-brand-primary/5"
                      : "border-ink-200 hover:border-ink-300"
                  )}
                >
                  <div className={cn("inline-flex items-center justify-center h-7 w-7 rounded-md mb-2", m.colour, m.text)}>
                    <Smartphone className="h-3.5 w-3.5" />
                  </div>
                  <div className="text-sm font-medium text-ink-900">{m.label}</div>
                  {m.sub && <div className="text-xs text-ink-500 mt-0.5">{m.sub}</div>}
                  {m.tag && <div className="text-[10px] text-brand-primary mt-0.5 font-medium">{m.tag}</div>}
                </button>
              ))}
            </div>
            <div className="pt-3 flex items-center gap-2">
              <button onClick={() => setStep("confirm")} className="btn-ghost">Back</button>
              <button onClick={startPayment} className="btn-primary flex-1">
                Authorise payment via {method.label}
              </button>
            </div>
          </div>
        )}

        {step === "authorising" && (
          <div className="p-10 text-center">
            <Loader2 className="h-10 w-10 text-brand-primary mx-auto animate-spin" />
            <p className="mt-4 text-sm text-ink-600">Routing your payment through {method.label}…</p>
          </div>
        )}

        {step === "prompt" && (
          <div className="p-8 text-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center mx-auto">
              <Smartphone className="h-8 w-8" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-ink-900">Check your phone</h2>
              <p className="text-sm text-ink-600 mt-1">
                {method.label} has sent a prompt to <span className="font-mono text-ink-900">{CITIZEN_DEMO_USER.phoneMasked}</span>
              </p>
              <p className="text-xs text-ink-500 mt-2">Enter your MoMo PIN on your phone to approve {formatGHS(obligation.amountGHS)} to Adentan Municipal Assembly.</p>
            </div>

            {/* Simulated phone UI */}
            <div className="mx-auto max-w-xs bg-ink-900 rounded-2xl p-4 text-left shadow-raised">
              <div className="text-[10px] text-ink-400 font-mono mb-2">MTN MOMO PUSH</div>
              <div className="text-sm text-white">Payment request</div>
              <div className="mt-2 text-xs text-ink-300">
                {obligation.agency}<br/>
                {obligation.type}<br/>
                <span className="font-semibold text-white">{formatGHS(obligation.amountGHS)}</span>
              </div>
              <div className="mt-3 bg-ink-800 rounded px-2 py-1.5 flex items-center gap-2">
                <span className="text-[10px] text-ink-400">Enter PIN</span>
                <span className="font-mono text-white tracking-[0.5em]">••••</span>
              </div>
            </div>

            <button onClick={confirmPin} className="btn-primary">
              Simulate PIN confirmation
            </button>
            <p className="text-[10px] text-ink-400">In a real transaction, the citizen enters their PIN on their handset. This button is a demo convenience.</p>
          </div>
        )}

        {step === "success" && (
          <div>
            <div className="bg-gradient-to-br from-brand-primary to-brand-primary-700 text-white p-8 text-center">
              <div className="h-16 w-16 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold">Payment successful</h2>
              <div className="mt-2 font-display text-4xl font-semibold tabular-nums">{formatGHS(obligation.amountGHS)}</div>
              <div className="mt-1 text-sm text-white/80">Paid to {obligation.agency}</div>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-ink-50 rounded-lg p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-ink-600">Receipt number</span>
                  <span className="font-mono text-ink-900">NRIP-RC-2026-{Math.floor(Math.random() * 900000) + 100000}</span>
                </div>
                <div className="flex justify-between text-sm mt-1.5">
                  <span className="text-ink-600">Method</span>
                  <span className="text-ink-900">{method.label}</span>
                </div>
                <div className="flex justify-between text-sm mt-1.5">
                  <span className="text-ink-600">Settlement</span>
                  <span className="text-ink-900">T+0 · direct to treasury</span>
                </div>
                <div className="flex justify-between text-sm mt-1.5">
                  <span className="text-ink-600">Status</span>
                  <span className="pill pill-success">Reconciled</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-white border-2 border-dashed border-ink-200 rounded-lg">
                <div className="h-16 w-16 bg-ink-900 rounded flex items-center justify-center shrink-0">
                  <QrCode className="h-8 w-8 text-white" />
                </div>
                <div className="text-xs text-ink-600 text-pretty">
                  <div className="font-medium text-ink-900">Tamper-evident receipt</div>
                  Scan to verify this receipt on the NRIP Public Transparency portal. The QR contains a cryptographic token signed by the audit-ingestor service.
                </div>
              </div>

              <div className="flex gap-2">
                <button className="btn-secondary flex-1"><Download className="h-4 w-4" /> Download PDF</button>
                <button className="btn-secondary flex-1"><Share2 className="h-4 w-4" /> Share receipt</button>
              </div>
              <Link href="/citizen" className="block text-center btn-ghost w-full">
                Back to home
              </Link>
            </div>
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-[10px] text-ink-400">
        This is a demo environment. No real payment was made and no real MoMo account was charged.
      </p>
    </div>
  );
}
