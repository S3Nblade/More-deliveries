import { DeliveryCard } from "@/components/delivery-card";
import { Button, Metric, Section, Shell } from "@/components/ui";
import { billingEntries, deliveries } from "@/lib/sample-data";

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
      <Section title="חוב פתוח למסעדה">
        <div className="mb-3 grid gap-3 sm:grid-cols-3">
          <Metric label="חוב פתוח" value={`₪${billingEntries.filter((item) => item.status === "open").reduce((sum, item) => sum + item.amount_nis, 0)}`} />
          <Metric label="במחלוקת" value={`₪${billingEntries.filter((item) => item.status === "disputed").reduce((sum, item) => sum + item.amount_nis, 0)}`} />
          <Metric label="משימות לחיוב" value={String(billingEntries.length)} />
        </div>
        <div className="grid gap-2">
          {billingEntries.map((entry) => (
            <div key={entry.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
              <span>
                <span className="block font-black">{entry.description}</span>
                <span className="text-sm text-slate-500">{entry.status === "open" ? "פתוח לתשלום" : entry.status === "paid" ? "שולם" : "בבדיקה"}</span>
              </span>
              <strong className="text-rose-700">₪{entry.amount_nis}</strong>
            </div>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
