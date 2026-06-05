import { Bike, PackageCheck, Store } from "lucide-react";
import { IsraelMap } from "@/components/israel-map";
import { Button, Metric, Section, Shell } from "@/components/ui";
import { courierPayouts, couriers, deliveries, restaurants } from "@/lib/sample-data";

export default function DashboardPage() {
  const openDeliveries = deliveries.filter((item) => item.status === "open");
  return (
    <Shell>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold text-emerald-700">מערכת דיספאץ׳ פרטית</p>
          <h1 className="text-3xl font-black text-slate-950">ניהול משלוחים בזמן אמת</h1>
        </div>
        <Button href="/restaurant/upload"><PackageCheck size={18} /> משלוח חדש</Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric label="משלוחים פתוחים" value={String(openDeliveries.length)} />
        <Metric label="מסעדות פעילות" value={String(restaurants.length)} />
        <Metric label="שליחים זמינים" value={String(couriers.filter((item) => item.is_active).length)} />
        <Metric label="רווחי שליחים היום" value={`₪${courierPayouts.reduce((sum, item) => sum + item.amount_nis, 0)}`} />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Section title="זרימות מהירות">
          <div className="grid gap-3">
            <Button href="/restaurant/upload"><Store size={18} /> העלאת צילום קבלה</Button>
            <Button href="/courier/jobs" variant="secondary"><Bike size={18} /> לוח משלוחים לשליחים</Button>
            <Button href="/admin/deliveries" variant="secondary">כניסה לדיספאצ׳ר</Button>
          </div>
        </Section>
        <Section title="מפת פעילות">
          <IsraelMap deliveries={openDeliveries} restaurant={restaurants[0]} />
        </Section>
      </div>
    </Shell>
  );
}
