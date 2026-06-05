import { MapPin, Phone, Route } from "lucide-react";
import { restaurants } from "@/lib/sample-data";
import type { Delivery } from "@/lib/types";
import { Button, StatusBadge } from "./ui";

export function DeliveryCard({ delivery, privateView = false, ctaHref }: { delivery: Delivery; privateView?: boolean; ctaHref?: string }) {
  const restaurant = restaurants.find((item) => item.id === delivery.restaurant_id);
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-slate-500">{restaurant?.name ?? "מסעדה"}</p>
          <h3 className="mt-1 text-lg font-black text-slate-950">{privateView ? delivery.customer_address : "אזור חלוקה משוער"}</h3>
        </div>
        <StatusBadge status={delivery.status} />
      </div>
      <div className="mt-4 grid gap-2 text-sm text-slate-600">
        <p className="flex items-center gap-2"><MapPin size={16} /> {privateView ? `${delivery.exact_lat.toFixed(5)}, ${delivery.exact_lng.toFixed(5)}` : `${delivery.public_lat.toFixed(4)}, ${delivery.public_lng.toFixed(4)} רדיוס 100 מ׳`}</p>
        <p className="flex items-center gap-2"><Route size={16} /> {delivery.distance_km ?? "-"} ק״מ משוער</p>
        {privateView && <p className="flex items-center gap-2"><Phone size={16} /> {delivery.customer_phone}</p>}
      </div>
      {delivery.notes && <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{delivery.notes}</p>}
      <div className="mt-4 flex items-center justify-between gap-3">
        <strong className="text-xl text-emerald-700">₪{delivery.price_nis}</strong>
        {ctaHref && <Button href={ctaHref}>{delivery.status === "open" ? "קח משלוח" : "פתח משלוח"}</Button>}
      </div>
    </article>
  );
}
