import { ComingSoonPage } from "@/components/coming-soon";
export default function Page() {
  return (
    <ComingSoonPage
      title="Apply for a permit"
      subtitle="FDA food business, EPA environmental, MMDA business operating, fire safety — all through one form, with intelligent pre-fill from your existing records."
      backHref="/citizen"
      backLabel="Back to citizen home"
      features={[
        "Pre-filled from your Ghana Card and business records",
        "Upload supporting documents from phone gallery",
        "Pay application fees via MoMo in the same flow",
        "Track review status with SMS updates",
        "Renew from your Documents page when due",
      ]}
    />
  );
}
