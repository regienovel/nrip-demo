import { ComingSoonPage } from "@/components/coming-soon";
export default function Page() {
  return (
    <ComingSoonPage
      title="File a dispute or appeal"
      subtitle="Every citizen has the right to appeal. NRIP's architecture guarantees it. This is the pathway."
      backHref="/citizen"
      backLabel="Back to citizen home"
      features={[
        "Appeal any compliance notice within the 21-day response window",
        "Attach evidence (photos, documents, voice notes)",
        "Track the officer's response in real time",
        "Escalate to agency supervisor or Ombudsman",
        "All actions audited; outcome feeds back to retrain the model",
      ]}
    />
  );
}
