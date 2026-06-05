import { DeliveryCard } from "@/components/delivery-card";
import { Button, Section, Shell } from "@/components/ui";
import { deliveries } from "@/lib/sample-data";

export default function RestaurantDeliveriesPage() {
  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-black">משלוחי המסעדה</h1>
        <Button href="/restaurant/upload">משלוח חדש</Button>
      </div>
      <Section title="היסטוריית משלוחים">
        <div className="grid gap-3 md:grid-cols-2">
          {deliveries.map((delivery) => <DeliveryCard key={delivery.id} delivery={delivery} privateView />)}
        </div>
      </Section>
    </Shell>
  );
}
