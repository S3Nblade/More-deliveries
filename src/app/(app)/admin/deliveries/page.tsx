import { DeliveryCard } from "@/components/delivery-card";
import { Button, Section, Shell } from "@/components/ui";
import { couriers, deliveries } from "@/lib/sample-data";

export default function AdminDeliveriesPage() {
  return (
    <Shell>
      <h1 className="text-3xl font-black">כל המשלוחים</h1>
      <Section title="דיספאצ׳ר">
        <div className="grid gap-3 md:grid-cols-2">
          {deliveries.map((delivery) => <DeliveryCard key={delivery.id} delivery={delivery} privateView />)}
        </div>
      </Section>
      <Section title="פקודות על משלוח">
        <div className="grid gap-3 lg:grid-cols-2">
          {deliveries.map((delivery) => (
            <div key={delivery.id} className="rounded-lg border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-black">{delivery.customer_address}</p>
                  <p className="text-sm text-slate-500">שליח: {couriers.find((item) => item.id === delivery.courier_id)?.display_name ?? "לא משויך"}</p>
                </div>
                <strong>₪{delivery.price_nis}</strong>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <Button variant="secondary">הסר משליח</Button>
                <Button variant="secondary">שייך מחדש</Button>
                <Button variant="danger">בטל</Button>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
