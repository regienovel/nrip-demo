import { PUBLISHED_PERFORMANCE } from "@/lib/demo-data";
import { Network, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Page() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <Link href="/public" className="inline-flex items-center gap-1.5 text-sm text-ink-600 hover:text-ink-900 mb-4">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to transparency
      </Link>
      <div className="mb-6">
        <div className="text-xs uppercase tracking-wider text-ink-500">Open integration register</div>
        <h1 className="font-display text-3xl font-semibold text-ink-900 mt-1">Every integration, in public</h1>
        <p className="mt-2 text-ink-600 max-w-3xl text-pretty">
          Every agency data feed is listed here. Each entry records the partner, the scope of integration, whether it's live, and what data flows in which direction. The agency can revoke its integration at any time.
        </p>
      </div>

      <div className="bg-white border border-ink-200 rounded-lg shadow-card overflow-hidden">
        <table className="data-grid">
          <thead>
            <tr>
              <th>Partner</th>
              <th>Status</th>
              <th>Scope</th>
            </tr>
          </thead>
          <tbody>
            {PUBLISHED_PERFORMANCE.integrations.map((i) => (
              <tr key={i.partner}>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-md bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                      <Network className="h-3.5 w-3.5" />
                    </div>
                    <span className="font-medium">{i.partner}</span>
                  </div>
                </td>
                <td>
                  <span className={i.status === "Live" ? "pill pill-success" : "pill pill-warning"}>
                    {i.status === "Live" && <CheckCircle2 className="h-3 w-3" />}
                    {i.status}
                  </span>
                </td>
                <td className="text-ink-700 text-pretty">{i.scope}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-5 text-sm text-ink-700">
        <p className="text-pretty">
          <span className="font-medium text-ink-900">Data flow is scoped and logged.</span>{" "}
          No agency's raw records leave the agency's system without explicit, documented, and time-limited authorisation. Aggregate signals (e.g., MoMo merchant volumes at district level) are anonymised before use. Every access is recorded in the immutable audit log.
        </p>
      </div>
    </div>
  );
}
