import { DeliveryCard } from "@/components/delivery-card";
import { Section, Shell } from "@/components/ui";
import { redactDeliveryForCourier } from "@/lib/privacy";
import { deliveries } from "@/lib/sample-data";

export default function CourierJobsPage() {
  const visibleDeliveries = deliveries.filter((item) => item.status === "open").map((item) => redactDeliveryForCourier(item));
  return (
    <Shell>
      <h1 className="text-3xl font-black">לוח משלוחים פתוחים</h1>
      <Section title="משלוחים זמינים">
        <div className="grid gap-3 md:grid-cols-2">
          {visibleDeliveries.map((delivery) => <DeliveryCard key={delivery.id} delivery={delivery} ctaHref={`/courier/jobs/${delivery.id}`} />)}
        </div>
      </Section>
    </Shell>
  );
}
