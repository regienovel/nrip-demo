import { PersonaShell } from "@/components/persona-shell";

export default function CitizenLayout({ children }: { children: React.ReactNode }) {
  return (
    <PersonaShell
      persona="citizen"
      nav={[
        { href: "/citizen", label: "Home" },
        { href: "/citizen/obligations", label: "Obligations" },
        { href: "/citizen/payments", label: "Payments" },
        { href: "/citizen/documents", label: "Documents" },
        { href: "/citizen/profile", label: "Profile" },
      ]}
    >
      {children}
    </PersonaShell>
  );
}
