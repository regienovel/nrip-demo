import { ComingSoonPage } from "@/components/coming-soon";
export default function Page() {
  return (
    <ComingSoonPage
      title="Entity 360°"
      subtitle="A single view of any citizen or business across every connected agency. Identity graph, asset holdings, declarations, payment history, open cases — one lookup."
      backHref="/officer"
      backLabel="Back to dashboard"
      features={[
        "Unified lookup by Ghana Card, TIN, or business name",
        "Graph visualisation of related entities (beneficial ownership, directorships)",
        "All agency records side-by-side (DVLA, Lands, GRA, FDA, EPA, MMDA)",
        "Compliance history with timeline of every interaction",
        "Data Protection Act-aware: every lookup is scoped, logged, and audited",
      ]}
    />
  );
}
