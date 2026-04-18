import { ComingSoonPage } from "@/components/coming-soon";
export default function Page() {
  return (
    <ComingSoonPage
      title="Payment history"
      subtitle="Every payment you've ever made through NRIP, reconciled to the treasury, with a verifiable QR on every receipt."
      backHref="/citizen"
      backLabel="Back to citizen home"
      features={[
        "Download PDF receipts with signed QR codes",
        "Filter by year, agency, method",
        "Tax certificates auto-generated at year-end",
        "Share receipts by SMS, WhatsApp, or email",
      ]}
    />
  );
}
