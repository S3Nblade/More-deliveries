import { calculateDeliveryPrice, defaultPricingRules } from "./pricing";
import { publicCoordinateOffset } from "./privacy";
import type { AppUser, BillingEntry, Courier, CourierPayout, Delivery, DeliveryStatusEvent, ManagerAction, Restaurant } from "./types";

const now = new Date("2026-06-05T12:00:00.000Z").toISOString();

export const users: AppUser[] = [
  user("user-admin", "admin@more-deliveries.local", "מור מנהל", "0501112233", "admin"),
  user("user-rest", "owner@more-deliveries.local", "רותם מסעדות", "0522223344", "restaurant"),
  user("user-courier-1", "courier1@more-deliveries.local", "איתי שליח", "0533334455", "courier"),
  user("user-courier-2", "courier2@more-deliveries.local", "נועה שליחה", "0544445566", "courier"),
];

export const restaurants: Restaurant[] = [
  {
    id: "rest-1",
    owner_user_id: "user-rest",
    name: "סביח העיר",
    address: "אבן גבירול 48, תל אביב",
    phone: "03-5551111",
    lat: 32.0782,
    lng: 34.7812,
    created_at: now,
    updated_at: now,
  },
];

export const couriers: Courier[] = [
  courier("courier-1", "user-courier-1", "איתי", "0533334455", "scooter", true),
  courier("courier-2", "user-courier-2", "נועה", "0544445566", "bike", true),
];

export const deliveries: Delivery[] = [
  delivery("delivery-1", null, "דנה כהן", "0525551234", "דיזנגוף 125, תל אביב", 32.0806, 34.7746, 2.1, "open", "הערת מסעדה ללא מידע פרטי"),
  delivery("delivery-2", "courier-1", "עמית לוי", "0507771122", "הרצל 20, ראשון לציון", 31.9647, 34.8048, 12.7, "accepted", "להתקשר בהגעה"),
  delivery("delivery-3", null, null, "0544441234", "אבן גבירול 48, תל אביב", 32.0782, 34.7812, 0.8, "draft", "ביטחון נמוך, דורש בדיקה"),
  delivery("delivery-4", "courier-1", "רוני הדר", "0529191919", "הבילויים 7, גדרה", 31.8142, 34.7793, 1.6, "delivered", "נמסר ללקוח"),
  delivery("delivery-5", "courier-1", "שי מזרחי", "0504545454", "הרצל 15, גדרה", 31.8158, 34.7774, 2.8, "delivered", "תשלום באשראי"),
];

export const statusEvents: DeliveryStatusEvent[] = [
  {
    id: "event-1",
    delivery_id: "delivery-2",
    user_id: "user-courier-1",
    old_status: "open",
    new_status: "accepted",
    note: "השליח קיבל את המשלוח",
    created_at: now,
  },
];

export const courierPayouts: CourierPayout[] = [
  payout("payout-1", "courier-1", "delivery-4", 18, "2026-06-05T09:25:00.000Z"),
  payout("payout-2", "courier-1", "delivery-5", 22, "2026-06-05T11:45:00.000Z"),
  payout("payout-3", "courier-1", "delivery-2", 52, "2026-06-01T18:20:00.000Z"),
];

export const billingEntries: BillingEntry[] = [
  bill("bill-1", "delivery-4", "משלוח גדרה - הבילויים 7", 18, "open"),
  bill("bill-2", "delivery-5", "משלוח גדרה - הרצל 15", 22, "open"),
  bill("bill-3", "delivery-2", "משלוח ראשון לציון", 52, "disputed"),
];

export const managerActions: ManagerAction[] = [
  {
    id: "action-1",
    delivery_id: "delivery-2",
    actor_user_id: "user-admin",
    target_user_id: "user-courier-1",
    type: "compensation",
    note: "פיצוי לשליח על המתנה במסעדה",
    amount_nis: 10,
    created_at: now,
  },
];

export { defaultPricingRules };

function user(id: string, email: string, fullName: string, phone: string, role: AppUser["role"]): AppUser {
  return { id, email, full_name: fullName, phone, role, created_at: now, updated_at: now };
}

function courier(id: string, userId: string, displayName: string, phone: string, vehicleType: Courier["vehicle_type"], isActive: boolean): Courier {
  return { id, user_id: userId, display_name: displayName, phone, vehicle_type: vehicleType, is_active: isActive, created_at: now, updated_at: now };
}

function delivery(
  id: string,
  courierId: string | null,
  customerName: string | null,
  phone: string,
  address: string,
  lat: number,
  lng: number,
  distance: number,
  status: Delivery["status"],
  notes: string,
): Delivery {
  const publicCoords = publicCoordinateOffset(lat, lng, id.length / 20);
  return {
    id,
    restaurant_id: "rest-1",
    courier_id: courierId,
    customer_name: customerName,
    customer_phone: phone,
    customer_address: address,
    exact_lat: lat,
    exact_lng: lng,
    public_lat: publicCoords.public_lat,
    public_lng: publicCoords.public_lng,
    price_nis: calculateDeliveryPrice(distance, defaultPricingRules).priceNis,
    distance_km: distance,
    status,
    receipt_image_url: "/receipt-placeholder.svg",
    ocr_raw_text: "Mock receipt OCR text",
    ocr_confidence: status === "draft" ? 0.62 : 0.87,
    notes,
    completed_at: status === "delivered" ? now : null,
    created_at: now,
    updated_at: now,
  };
}

function payout(id: string, courierId: string, deliveryId: string, amount: number, completedAt: string): CourierPayout {
  return { id, courier_id: courierId, delivery_id: deliveryId, amount_nis: amount, completed_at: completedAt };
}

function bill(id: string, deliveryId: string, description: string, amount: number, status: BillingEntry["status"]): BillingEntry {
  return { id, restaurant_id: "rest-1", delivery_id: deliveryId, description, amount_nis: amount, status, created_at: now };
}
