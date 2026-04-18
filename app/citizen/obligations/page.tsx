import { ComingSoonPage } from "@/components/coming-soon";
export default function Page() {
  return (
    <ComingSoonPage
      title="All obligations"
      subtitle="A full history of every obligation across every agency, filtered and searchable, with payment plan setup and dispute filing in one place."
      backHref="/citizen"
      backLabel="Back to citizen home"
      features={[
        "Filter by agency, type, status, MMDA",
        "Set up a payment plan for large obligations",
        "Bulk-pay multiple obligations in one MoMo authorisation",
        "Export to PDF for personal records",
      ]}
    />
  );
}
