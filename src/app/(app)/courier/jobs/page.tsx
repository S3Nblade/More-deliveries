import { DeliveryCard } from "@/components/delivery-card";
import { Metric, Section, Shell } from "@/components/ui";
import { courierPayouts, deliveries } from "@/lib/sample-data";

export default function CourierJobsPage() {
  const openDeliveries = deliveries.filter((item) => item.status === "open");
  const todaysTotal = courierPayouts.reduce((sum, item) => sum + item.amount_nis, 0);
  const monthTotal = courierPayouts.reduce((sum, item) => sum + item.amount_nis, 0);
  return (
    <Shell>
      <h1 className="text-3xl font-black">לוח משלוחים פתוחים</h1>
      <div className="grid gap-3 sm:grid-cols-2">
        <Metric label="הרווחת היום" value={`₪${todaysTotal}`} />
        <Metric label="סה״כ החודש" value={`₪${monthTotal}`} />
      </div>
      <Section title="משלוחים זמינים">
        <div className="grid gap-3 md:grid-cols-2">
          {openDeliveries.map((delivery) => <DeliveryCard key={delivery.id} delivery={delivery} privateView ctaHref={`/courier/jobs/${delivery.id}`} />)}
        </div>
      </Section>
      <Section title="משימות שהושלמו ורווחים">
        <div className="grid gap-2">
          {courierPayouts.map((payout) => {
            const delivery = deliveries.find((item) => item.id === payout.delivery_id);
            return (
              <div key={payout.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                <span>
                  <span className="block font-black">{delivery?.customer_address}</span>
                  <span className="text-sm text-slate-500">{new Date(payout.completed_at).toLocaleDateString("he-IL")}</span>
                </span>
                <strong className="text-emerald-700">₪{payout.amount_nis}</strong>
              </div>
            );
          })}
        </div>
      </Section>
    </Shell>
  );
}
