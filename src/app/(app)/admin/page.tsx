import { Button, Metric, Section, Shell } from "@/components/ui";
import { couriers, deliveries, restaurants, users } from "@/lib/sample-data";

export default function AdminPage() {
  return (
    <Shell>
      <h1 className="text-3xl font-black">דשבורד מנהל</h1>
      <div className="grid gap-3 sm:grid-cols-4">
        <Metric label="כל המשלוחים" value={String(deliveries.length)} />
        <Metric label="מסעדות" value={String(restaurants.length)} />
        <Metric label="שליחים" value={String(couriers.length)} />
        <Metric label="משתמשים" value={String(users.length)} />
      </div>
      <Section title="ניהול">
        <div className="grid gap-3 sm:grid-cols-3">
          <Button href="/admin/deliveries">משלוחים</Button>
          <Button href="/admin/pricing" variant="secondary">מחירון</Button>
          <Button href="/admin/users" variant="secondary">משתמשים</Button>
        </div>
      </Section>
    </Shell>
  );
}
