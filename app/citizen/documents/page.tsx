import { ComingSoonPage } from "@/components/coming-soon";
export default function Page() {
  return (
    <ComingSoonPage
      title="My documents"
      subtitle="Permits, certificates, and official records — all in one place, all verifiable by QR, all renewable from here."
      backHref="/citizen"
      backLabel="Back to citizen home"
      features={[
        "FDA, EPA, MMDA operating permits",
        "Vehicle roadworthy certificates",
        "Property title records via Lands Commission",
        "One-tap renewal with reminder notifications",
      ]}
    />
  );
}
