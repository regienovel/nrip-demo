import { PUBLISHED_PERFORMANCE } from "@/lib/demo-data";
import { Network } from "lucide-react";

export default function AgenciesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-6">
        <div className="text-xs uppercase tracking-wider text-ink-500">Agencies</div>
        <h1 className="font-display text-3xl font-semibold text-ink-900 mt-1">Connected agencies</h1>
        <p className="mt-2 text-ink-600 max-w-3xl">
          NRIP integrates with existing agency systems rather than replacing them. Each integration is scoped, documented, and revocable by the agency at any time.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {PUBLISHED_PERFORMANCE.integrations.map((i) => (
          <div key={i.partner} className="bg-white border border-ink-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-8 w-8 rounded-md bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                <Network className="h-4 w-4" />
              </div>
              <span className={i.status === "Live" ? "pill pill-success ml-auto" : "pill pill-warning ml-auto"}>{i.status}</span>
            </div>
            <div className="font-medium text-ink-900">{i.partner}</div>
            <div className="text-xs text-ink-600 mt-1 text-pretty">{i.scope}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
