import { ComingSoonPage } from "@/components/coming-soon";
export default function Page() {
  return (
    <ComingSoonPage
      title="Register an RFID tag"
      subtitle="Link a tag to your vehicle and your Ghana Card. Auto top-up via MoMo. Free-flow on every Ghana Highways plaza."
      backHref="/citizen"
      backLabel="Back to citizen home"
      features={[
        "Scan tag barcode with your phone camera",
        "Link to vehicle by plate number (pulled from DVLA)",
        "Set auto top-up threshold and amount",
        "Switch MoMo provider at any time",
        "Fleet-level accounts for trotros, taxis, hauliers",
      ]}
    />
  );
}
