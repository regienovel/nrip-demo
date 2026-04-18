"use client";

import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";

export function ComingSoonPage({
  title,
  subtitle,
  backHref,
  backLabel,
  features,
}: {
  title: string;
  subtitle: string;
  backHref: string;
  backLabel: string;
  features?: string[];
}) {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 text-center">
      <div className="h-16 w-16 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mx-auto">
        <Construction className="h-8 w-8" />
      </div>
      <div className="mt-6 text-xs uppercase tracking-wider text-ink-500">Feature preview</div>
      <h1 className="mt-1 font-display text-3xl font-semibold text-ink-900">{title}</h1>
      <p className="mt-3 text-ink-600 text-pretty">{subtitle}</p>

      {features && (
        <ul className="mt-8 max-w-md mx-auto space-y-2 text-left">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-ink-700">
              <span className="font-mono text-xs text-brand-primary mt-0.5 shrink-0">{(i + 1).toString().padStart(2, "0")}</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10 inline-flex items-center gap-2">
        <Link href={backHref} className="btn-secondary">
          <ArrowLeft className="h-4 w-4" /> {backLabel}
        </Link>
      </div>
    </div>
  );
}
