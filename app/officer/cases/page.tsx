import Link from "next/link";
import { SAMPLE_CASES, formatGHS, relativeTime } from "@/lib/demo-data";
import { RiskDial, StatusPill } from "../page";
import { Filter, Search } from "lucide-react";

export default function CasesListPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-500">Compliance workbench</div>
          <h1 className="font-display text-2xl font-semibold text-ink-900 mt-1">Cases</h1>
          <p className="mt-1 text-ink-600 text-sm">Every case is engine-opened, officer-adjudicated, and fully audited.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary text-xs"><Filter className="h-3.5 w-3.5" /> Filters</button>
          <button className="btn-secondary text-xs"><Search className="h-3.5 w-3.5" /> Search</button>
        </div>
      </div>

      <div className="bg-white border border-ink-200 rounded-lg shadow-card overflow-hidden">
        <table className="data-grid">
          <thead>
            <tr>
              <th>Risk</th>
              <th>Subject</th>
              <th>Type</th>
              <th>Agency</th>
              <th className="text-right">At risk</th>
              <th>Status</th>
              <th>Assigned</th>
              <th>Last updated</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_CASES.map((c) => (
              <tr key={c.id} className="cursor-pointer">
                <td><RiskDial score={c.riskScore} /></td>
                <td>
                  <Link href={`/officer/cases/${c.id}`} className="block">
                    <div className="font-medium text-ink-900 hover:text-brand-primary">{c.subject.name}</div>
                    <div className="text-[10px] font-mono text-ink-400">{c.caseNumber}</div>
                  </Link>
                </td>
                <td className="text-ink-700 max-w-xs text-pretty">{c.type}</td>
                <td className="text-ink-600">{c.agency}</td>
                <td className="text-right font-mono tabular-nums">{formatGHS(c.revenueAtRisk, { compact: true })}</td>
                <td><StatusPill status={c.status} /></td>
                <td className="text-ink-600 text-xs">{c.assignedTo}</td>
                <td className="text-ink-500 text-xs whitespace-nowrap">{relativeTime(c.lastUpdated)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-ink-500">
        Showing {SAMPLE_CASES.length} sample cases. A production workbench holds millions, filtered and saved-view-driven like a professional operator tool (Linear / Stripe / Palantir patterns).
      </p>
    </div>
  );
}
