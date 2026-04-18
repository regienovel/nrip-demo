import { cn } from "@/lib/utils";

export function NripLogo({ className, variant = "default" }: { className?: string; variant?: "default" | "mono" }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative">
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <rect x="0" y="0" width="32" height="32" rx="6" fill="#0A6E4E" />
          {/* Stylised Adinkra-inspired gye-nyame glyph as monogram */}
          <path
            d="M16 6 L16 26 M10 9 C10 9 10 23 16 23 C22 23 22 9 22 9 M8 16 L24 16"
            stroke="#B8860B"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="16" cy="16" r="2" fill="#B8860B" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={cn("font-display font-semibold tracking-tight", variant === "mono" ? "text-ink-50" : "text-ink-900")}>
          NRIP
        </span>
        <span className={cn("text-[10px] uppercase tracking-widest", variant === "mono" ? "text-ink-300" : "text-ink-500")}>
          Ghana · Revenue Intelligence
        </span>
      </div>
    </div>
  );
}

export function KenteStrip({ className }: { className?: string }) {
  return <div className={cn("h-1 kente-strip", className)} aria-hidden="true" />;
}
