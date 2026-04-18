"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NripLogo, KenteStrip } from "./brand";
import { Bell, Search, ChevronDown, CircleUser } from "lucide-react";

type Persona = {
  key: "minister" | "officer" | "citizen" | "public";
  label: string;
  role: string;
  user: string;
  agency: string;
  href: string;
};

const PERSONAS: Persona[] = [
  { key: "minister", label: "Minister", role: "Executive dashboard", user: "Hon. K. Forson", agency: "Ministry of Finance", href: "/minister" },
  { key: "officer", label: "Officer", role: "Compliance workbench", user: "Akosua Boateng", agency: "GRA · Large Taxpayer Unit", href: "/officer" },
  { key: "citizen", label: "Citizen", role: "My obligations", user: "Akua Asante", agency: "Adentan, GA", href: "/citizen" },
  { key: "public", label: "Public", role: "Transparency portal", user: "Public view", agency: "Unauthenticated", href: "/public" },
];

export function PersonaShell({
  children,
  persona,
  nav,
}: {
  children: React.ReactNode;
  persona: Persona["key"];
  nav?: { href: string; label: string; active?: boolean }[];
}) {
  const current = PERSONAS.find((p) => p.key === persona)!;

  return (
    <div className="min-h-screen flex flex-col bg-ink-50">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-ink-200">
        <KenteStrip />
        <div className="flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:opacity-80 transition-opacity">
              <NripLogo />
            </Link>
            <div className="h-6 w-px bg-ink-200" />
            <PersonaSwitcher current={current} />
          </div>
          {nav && (
            <nav className="hidden md:flex items-center gap-1">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-md transition-colors",
                    n.active
                      ? "bg-brand-primary/10 text-brand-primary-800 font-medium"
                      : "text-ink-600 hover:text-ink-900 hover:bg-ink-100"
                  )}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          )}
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 px-3 py-1.5 text-sm text-ink-500 bg-ink-50 border border-ink-200 rounded-md hover:bg-ink-100">
              <Search className="h-3.5 w-3.5" />
              <span className="text-xs">Search</span>
              <kbd className="text-[10px] font-mono bg-white border border-ink-200 px-1 rounded">⌘K</kbd>
            </button>
            <button className="relative p-2 rounded-md hover:bg-ink-100">
              <Bell className="h-4 w-4 text-ink-600" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-brand-accent rounded-full" />
            </button>
            <div className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-ink-100 cursor-pointer">
              <div className="h-7 w-7 rounded-full bg-brand-primary/10 text-brand-primary-800 flex items-center justify-center text-xs font-semibold">
                {current.user.split(" ").map((w) => w[0]).slice(0, 2).join("")}
              </div>
              <div className="hidden md:block leading-none">
                <div className="text-xs font-medium text-ink-900">{current.user}</div>
                <div className="text-[10px] text-ink-500">{current.agency}</div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}

function PersonaSwitcher({ current }: { current: Persona }) {
  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-2.5 py-1 rounded-md hover:bg-ink-100">
        <CircleUser className="h-4 w-4 text-brand-primary" />
        <div className="text-left leading-none">
          <div className="text-[10px] uppercase tracking-wider text-ink-500">Viewing as</div>
          <div className="text-sm font-medium text-ink-900">{current.label} · {current.role}</div>
        </div>
        <ChevronDown className="h-3.5 w-3.5 text-ink-400" />
      </button>
      <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-ink-200 rounded-lg shadow-raised opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
        <div className="p-2">
          <div className="px-3 py-2 text-[10px] uppercase tracking-wider text-ink-500 font-medium">Switch persona</div>
          {PERSONAS.map((p) => (
            <Link
              key={p.key}
              href={p.href}
              className={cn(
                "flex items-start gap-3 px-3 py-2.5 rounded-md hover:bg-ink-50",
                p.key === current.key && "bg-brand-primary/5"
              )}
            >
              <div className={cn(
                "mt-0.5 h-8 w-8 rounded-md flex items-center justify-center text-sm font-semibold",
                p.key === "minister" && "bg-brand-primary/10 text-brand-primary-800",
                p.key === "officer" && "bg-info/10 text-info",
                p.key === "citizen" && "bg-brand-secondary/10 text-brand-secondary-600",
                p.key === "public" && "bg-ink-200 text-ink-700"
              )}>
                {p.label[0]}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-ink-900">{p.label}</div>
                <div className="text-xs text-ink-500">{p.role}</div>
                <div className="text-xs text-ink-600 mt-0.5">{p.user} · <span className="text-ink-400">{p.agency}</span></div>
              </div>
            </Link>
          ))}
        </div>
        <div className="border-t border-ink-100 px-4 py-2.5 text-xs text-ink-500">
          Switch personas freely — this is a demo environment.
        </div>
      </div>
    </div>
  );
}
