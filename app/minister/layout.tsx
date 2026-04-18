import { PersonaShell } from "@/components/persona-shell";

export default function MinisterLayout({ children }: { children: React.ReactNode }) {
  return (
    <PersonaShell
      persona="minister"
      nav={[
        { href: "/minister", label: "Overview", active: true },
        { href: "/minister/revenue", label: "Revenue explorer" },
        { href: "/minister/leakage", label: "Leakage hotspots" },
        { href: "/minister/agencies", label: "Agencies" },
      ]}
    >
      {children}
    </PersonaShell>
  );
}
