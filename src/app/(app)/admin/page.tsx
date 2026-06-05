import { Button, Metric, Section, Shell } from "@/components/ui";
import { billingEntries, courierPayouts, couriers, deliveries, managerActions, restaurants, users } from "@/lib/sample-data";

export default function AdminPage() {
  return (
    <Shell>
      <h1 className="text-3xl font-black">דשבורד מנהל</h1>
      <div className="grid gap-3 sm:grid-cols-4">
        <Metric label="כל המשלוחים" value={String(deliveries.length)} />
        <Metric label="מסעדות" value={String(restaurants.length)} />
        <Metric label="שליחים" value={String(couriers.length)} />
        <Metric label="משתמשים" value={String(users.length)} />
        <Metric label="חובות מסעדות" value={`₪${billingEntries.reduce((sum, item) => sum + item.amount_nis, 0)}`} />
        <Metric label="תשלומי שליחים" value={`₪${courierPayouts.reduce((sum, item) => sum + item.amount_nis, 0)}`} />
      </div>
      <Section title="ניהול">
        <div className="grid gap-3 sm:grid-cols-3">
          <Button href="/admin/deliveries">משלוחים</Button>
          <Button href="/admin/pricing" variant="secondary">מחירון</Button>
          <Button href="/admin/users" variant="secondary">משתמשים</Button>
        </div>
      </Section>
      <Section title="פקודות מנהל מהירות">
        <div className="grid gap-3 md:grid-cols-2">
          {["הסר משלוח משליח", "שייך מחדש לשליח אחר", "פיצוי לשליח/מסעדה", "חסום משתמש", "בטל משלוח", "פתח קריאת בעיה"].map((command) => (
            <button key={command} className="min-h-12 rounded-lg border border-slate-300 bg-white px-4 text-right text-sm font-black hover:bg-slate-50">{command}</button>
          ))}
        </div>
      </Section>
      <Section title="פעולות אחרונות">
        <div className="grid gap-2">
          {managerActions.map((action) => (
            <div key={action.id} className="rounded-lg border border-slate-200 p-3">
              <p className="font-black">{action.type} {action.amount_nis ? `· ₪${action.amount_nis}` : ""}</p>
              <p className="text-sm text-slate-500">{action.note}</p>
            </div>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
