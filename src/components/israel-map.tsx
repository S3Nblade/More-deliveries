import { Bike, Building2, MapPinned, Navigation } from "lucide-react";
import type React from "react";
import type { Delivery, Restaurant } from "@/lib/types";
import { Button } from "./ui";

const courierLocation = { lat: 31.8169, lng: 34.7799, label: "מיקום השליח בגדרה" };

export function IsraelMap({
  deliveries,
  restaurant,
  activeDelivery,
  exact = false,
}: {
  deliveries: Delivery[];
  restaurant?: Restaurant;
  activeDelivery?: Delivery;
  exact?: boolean;
}) {
  const target = activeDelivery ?? deliveries[0];
  const destination = target ? `${target.exact_lat},${target.exact_lng}` : `${courierLocation.lat},${courierLocation.lng}`;
  const origin = restaurant ? `${restaurant.lat},${restaurant.lng}` : `${courierLocation.lat},${courierLocation.lng}`;

  return (
    <div className="relative min-h-[430px] overflow-hidden rounded-lg border border-slate-200 bg-[#dff4ef]">
      <div className="absolute inset-0">
        <div className="absolute left-[30%] top-[5%] h-[92%] w-[34%] rotate-[-8deg] rounded-[48%] bg-[#f7f5df] shadow-inner" />
        <div className="absolute left-[39%] top-[52%] h-[18%] w-[16%] rounded-full bg-[#c9ead9]" />
        <div className="absolute left-[42%] top-[61%] h-[7%] w-[8%] rounded-full bg-[#9bd4bf]" />
        <div className="absolute left-[8%] top-0 h-full w-[24%] bg-[#7ec8d8]/45" />
      </div>

      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 bg-white/90 p-3 text-sm font-bold text-slate-700">
        <span className="flex items-center gap-2"><MapPinned size={17} /> ישראל · מוקד גדרה</span>
        <span>{exact ? "כתובות מדויקות" : "נקודות פתוחות לשליח"}</span>
      </div>

      <MapPin top="64%" right="46%" tone="courier" label={courierLocation.label} icon={<Bike size={16} />} />

      {restaurant && (
        <MapPin top="57%" right="43%" tone="restaurant" label={restaurant.name} icon={<Building2 size={16} />} />
      )}

      {deliveries.map((delivery, index) => (
        <MapPin
          key={delivery.id}
          top={`${58 + index * 5}%`}
          right={`${48 + index * 6}%`}
          tone={activeDelivery?.id === delivery.id ? "customer" : "open"}
          label={exact ? delivery.customer_address : `משלוח פתוח · ₪${delivery.price_nis}`}
          icon={<Navigation size={16} />}
        />
      ))}

      {target && (
        <div className="absolute inset-x-3 bottom-3 grid gap-2 rounded-lg bg-white/95 p-3 shadow-sm sm:grid-cols-[1fr_auto_auto] sm:items-center">
          <div>
            <p className="text-sm font-black text-slate-950">{exact ? target.customer_address : "מסלול באזור גדרה"}</p>
            <p className="text-xs text-slate-500">שליח → מסעדה → לקוח · {target.distance_km} ק״מ · ₪{target.price_nis}</p>
          </div>
          <Button href={`https://waze.com/ul?ll=${destination}&navigate=yes`} variant="secondary">פתח Waze</Button>
          <Button href={`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`}>Google Maps</Button>
        </div>
      )}
    </div>
  );
}

function MapPin({ top, right, label, icon, tone }: { top: string; right: string; label: string; icon: React.ReactNode; tone: "courier" | "restaurant" | "customer" | "open" }) {
  const color = {
    courier: "bg-sky-600 ring-sky-500/20",
    restaurant: "bg-amber-600 ring-amber-500/20",
    customer: "bg-rose-600 ring-rose-500/20",
    open: "bg-emerald-600 ring-emerald-500/20",
  }[tone];

  return (
    <div className="absolute flex -translate-y-1/2 translate-x-1/2 items-center gap-2" style={{ top, right }}>
      <span className={`grid size-10 place-items-center rounded-full text-white shadow-lg ring-8 ${color}`}>{icon}</span>
      <span className="max-w-36 rounded-md bg-white/90 px-2 py-1 text-xs font-bold text-slate-700 shadow-sm">{label}</span>
    </div>
  );
}
