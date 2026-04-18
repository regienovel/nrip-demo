import { PersonaShell } from "@/components/persona-shell";

export default function OfficerLayout({ children }: { children: React.ReactNode }) {
  return (
    <PersonaShell
      persona="officer"
      nav={[
        { href: "/officer", label: "Dashboard" },
        { href: "/officer/cases", label: "Cases" },
        { href: "/officer/query", label: "Ask NRIP" },
        { href: "/officer/entities", label: "Entity 360°" },
      ]}
    >
      {children}
    </PersonaShell>
  );
}
