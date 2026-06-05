import { IsraelMap } from "@/components/israel-map";
import { Section, Shell } from "@/components/ui";
import { deliveries, restaurants } from "@/lib/sample-data";

export default function CourierMapPage() {
  return (
    <Shell>
      <h1 className="text-3xl font-black">מפת משלוחים</h1>
      <Section title="מפת ישראל - מוקד גדרה">
        <IsraelMap deliveries={deliveries.filter((item) => item.status === "open")} restaurant={restaurants[0]} exact />
      </Section>
    </Shell>
  );
}
