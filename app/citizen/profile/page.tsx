import { ComingSoonPage } from "@/components/coming-soon";
export default function Page() {
  return (
    <ComingSoonPage
      title="Profile & privacy"
      subtitle="Your Ghana Card-linked profile, your vehicles, your properties, and your Data Protection Act 843 subject rights — all in one place."
      backHref="/citizen"
      backLabel="Back to citizen home"
      features={[
        "Subject Access Request (SAR)",
        "Data rectification request",
        "Data erasure request (where lawful)",
        "Notification preferences per agency",
        "Language preference (English live, Twi/Ga/Ewe/Dagbani/Hausa roadmap)",
      ]}
    />
  );
}
