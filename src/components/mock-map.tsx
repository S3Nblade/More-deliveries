import type { Delivery } from "@/lib/types";

export function MockMap({ deliveries, exact = false }: { deliveries: Delivery[]; exact?: boolean }) {
  return (
    <div className="map-grid relative min-h-[360px] overflow-hidden rounded-lg border border-slate-200 bg-cyan-50">
      <div className="absolute inset-x-0 top-0 bg-white/85 p-3 text-sm font-bold text-slate-700">
        {exact ? "מפה עם נקודות מדויקות למורשים" : "מפת שליחים עם נקודות מטושטשות עד 100 מטר"}
      </div>
      {deliveries.map((delivery, index) => (
        <div
          key={delivery.id}
          className="absolute grid size-12 place-items-center rounded-full bg-emerald-600 text-sm font-black text-white shadow-lg ring-8 ring-emerald-500/20"
          style={{ top: `${24 + index * 19}%`, right: `${18 + index * 23}%` }}
          title={exact ? delivery.customer_address : "אזור משוער"}
        >
          ₪{delivery.price_nis}
        </div>
      ))}
    </div>
  );
}
