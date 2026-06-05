import { MockMap } from "@/components/mock-map";
import { Section, Shell } from "@/components/ui";
import { deliveries } from "@/lib/sample-data";

export default function CourierMapPage() {
  return (
    <Shell>
      <h1 className="text-3xl font-black">מפת משלוחים</h1>
      <Section title="נקודות משוערות לפני קבלה">
        <MockMap deliveries={deliveries.filter((item) => item.status === "open")} />
      </Section>
    </Shell>
  );
}
