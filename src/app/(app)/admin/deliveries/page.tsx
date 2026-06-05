import { DeliveryCard } from "@/components/delivery-card";
import { Section, Shell } from "@/components/ui";
import { deliveries } from "@/lib/sample-data";

export default function AdminDeliveriesPage() {
  return (
    <Shell>
      <h1 className="text-3xl font-black">כל המשלוחים</h1>
      <Section title="דיספאצ׳ר">
        <div className="grid gap-3 md:grid-cols-2">
          {deliveries.map((delivery) => <DeliveryCard key={delivery.id} delivery={delivery} privateView />)}
        </div>
      </Section>
    </Shell>
  );
}
