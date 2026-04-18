"use client";

import { useState } from "react";
import { QrCode, CheckCircle2, ShieldCheck, FileText, Camera, Loader2 } from "lucide-react";

export default function VerifyPage() {
  const [state, setState] = useState<"idle" | "scanning" | "verified">("idle");

  function scan() {
    setState("scanning");
    setTimeout(() => setState("verified"), 1400);
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="mb-6">
        <div className="text-xs uppercase tracking-wider text-ink-500">Public verification</div>
        <h1 className="font-display text-3xl font-semibold text-ink-900 mt-1">Verify a document</h1>
        <p className="mt-2 text-ink-600 text-pretty">
          Any citizen, business, or agency can scan a QR code on a NRIP-issued permit or receipt and verify its authenticity against the immutable audit trail. No login required.
        </p>
      </div>

      {state === "idle" && (
        <div className="bg-white border border-ink-200 rounded-xl p-10 text-center shadow-card">
          <div className="h-20 w-20 rounded-full bg-ink-100 flex items-center justify-center mx-auto">
            <QrCode className="h-10 w-10 text-ink-600" />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold text-ink-900">Scan a document QR</h2>
          <p className="mt-2 text-sm text-ink-600 text-pretty">
            Use your phone camera or upload an image of the QR found on any NRIP-issued certificate.
          </p>
          <button onClick={scan} className="mt-6 btn-primary mx-auto">
            <Camera className="h-4 w-4" /> Simulate scanning a permit QR
          </button>
        </div>
      )}

      {state === "scanning" && (
        <div className="bg-white border border-ink-200 rounded-xl p-10 text-center shadow-card">
          <Loader2 className="h-10 w-10 text-brand-primary animate-spin mx-auto" />
          <p className="mt-4 text-sm text-ink-600">Verifying cryptographic signature…</p>
        </div>
      )}

      {state === "verified" && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-gradient-to-br from-success to-success/90 text-white p-6 rounded-xl shadow-card flex items-center gap-4">
            <CheckCircle2 className="h-12 w-12 shrink-0" />
            <div>
              <h2 className="font-display text-xl font-semibold">Document is authentic</h2>
              <p className="text-sm text-white/90 mt-1">Signature matches. Document is current and properly recorded on the NRIP audit trail.</p>
            </div>
          </div>

          <div className="bg-white border border-ink-200 rounded-xl p-6 shadow-card">
            <div className="flex items-start gap-3 pb-4 border-b border-ink-100">
              <div className="h-10 w-10 rounded-md bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs text-ink-500">FDA Food & Beverage Permit</div>
                <div className="font-medium text-ink-900 mt-0.5">FDA-FB-2026-44218</div>
              </div>
              <span className="pill pill-success ml-auto">Current</span>
            </div>
            <dl className="mt-4 space-y-2.5 text-sm">
              <Row label="Issued to" value="Adinkra Foods Ghana Ltd" />
              <Row label="TIN" value="C0019284***" mono />
              <Row label="Premises" value="House No. 22, Ring Road East, Accra" />
              <Row label="Issued on" value="2026-01-18" />
              <Row label="Valid until" value="2027-01-17" />
              <Row label="Issued by" value="Food and Drugs Authority (FDA)" />
              <Row label="Signature hash" value="sha256:8f4c…a2e9" mono />
            </dl>
          </div>

          <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-5 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-ink-900">What you just verified</div>
              <p className="mt-1 text-sm text-ink-700 text-pretty">
                This QR carries a JWT signed by the NRIP audit-ingestor service. The signature proves the document was
                issued by the agency shown, on the date shown, and hasn't been altered since. The same QR verifies on any device, by anyone, without authentication.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between items-baseline gap-4">
      <dt className="text-ink-500 shrink-0">{label}</dt>
      <dd className={mono ? "font-mono text-ink-900 text-right" : "text-ink-900 text-right"}>{value}</dd>
    </div>
  );
}
