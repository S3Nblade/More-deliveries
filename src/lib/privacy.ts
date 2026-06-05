import type { Delivery, UserRole } from "./types";

export function publicCoordinateOffset(lat: number, lng: number, seed = Math.random()) {
  const radiusMeters = seed * 100;
  const angle = seed * Math.PI * 2;
  const latOffset = (radiusMeters * Math.cos(angle)) / 111_320;
  const lngOffset = (radiusMeters * Math.sin(angle)) / (111_320 * Math.cos((lat * Math.PI) / 180));
  return { public_lat: lat + latOffset, public_lng: lng + lngOffset };
}

export function canViewPrivateDeliveryDetails(delivery: Delivery, viewer: { role: UserRole; courierId?: string | null }) {
  return viewer.role === "admin" || (viewer.role === "courier" && delivery.courier_id === viewer.courierId);
}

export function redactDeliveryForCourier(delivery: Delivery, courierId?: string | null) {
  const canViewPrivate = canViewPrivateDeliveryDetails(delivery, { role: "courier", courierId });
  return {
    ...delivery,
    customer_name: canViewPrivate ? delivery.customer_name : null,
    customer_phone: canViewPrivate ? delivery.customer_phone : "",
    customer_address: canViewPrivate ? delivery.customer_address : "אזור משוער בלבד",
    exact_lat: canViewPrivate ? delivery.exact_lat : delivery.public_lat,
    exact_lng: canViewPrivate ? delivery.exact_lng : delivery.public_lng,
  };
}
