import { ComingSoonPage } from "@/components/coming-soon";
export default function Page() {
  return (
    <ComingSoonPage
      title="Quarterly performance reports"
      subtitle="Every quarter, NRIP publishes a full performance report against the independently audited baseline. Past reports remain available indefinitely."
      backHref="/public"
      backLabel="Back to transparency"
      features={[
        "Revenue by stream, agency, district, and time",
        "Compliance funnel with outcome breakdown",
        "Officer override rates and reasons (aggregate, anonymised)",
        "Appeal rates and upheld-in-citizen's-favour rates",
        "Platform uptime, incident log, and remediation actions",
        "Signed off by the independent baseline auditor",
      ]}
    />
  );
}
