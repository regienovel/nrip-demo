import { PersonaShell } from "@/components/persona-shell";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <PersonaShell
      persona="public"
      nav={[
        { href: "/public", label: "Overview" },
        { href: "/public/performance", label: "Performance" },
        { href: "/public/integrations", label: "Integrations" },
        { href: "/public/verify", label: "Verify a permit" },
      ]}
    >
      {children}
    </PersonaShell>
  );
}
