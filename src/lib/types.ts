export type UserRole = "admin" | "restaurant" | "courier";
export type DeliveryStatus = "draft" | "open" | "accepted" | "picked_up" | "delivered" | "cancelled" | "problem";
export type VehicleType = "scooter" | "bike" | "car";

export type AppUser = {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
};

export type Restaurant = {
  id: string;
  owner_user_id: string;
  name: string;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  created_at: string;
  updated_at: string;
};

export type Courier = {
  id: string;
  user_id: string;
  display_name: string;
  phone: string;
  vehicle_type: VehicleType;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type Delivery = {
  id: string;
  restaurant_id: string;
  courier_id: string | null;
  customer_name: string | null;
  customer_phone: string;
  customer_address: string;
  exact_lat: number;
  exact_lng: number;
  public_lat: number;
  public_lng: number;
  price_nis: number;
  distance_km: number | null;
  status: DeliveryStatus;
  receipt_image_url: string;
  ocr_raw_text: string;
  ocr_confidence: number;
  notes: string | null;
  completed_at?: string | null;
  created_at: string;
  updated_at: string;
};

export type BillingEntry = {
  id: string;
  restaurant_id: string;
  delivery_id: string;
  description: string;
  amount_nis: number;
  status: "open" | "paid" | "disputed";
  created_at: string;
};

export type CourierPayout = {
  id: string;
  courier_id: string;
  delivery_id: string;
  amount_nis: number;
  completed_at: string;
};

export type ManagerAction = {
  id: string;
  delivery_id?: string;
  actor_user_id: string;
  target_user_id?: string;
  type: "remove_from_courier" | "compensation" | "block_user" | "reassign" | "cancel_delivery";
  note: string;
  amount_nis?: number;
  created_at: string;
};

export type DeliveryStatusEvent = {
  id: string;
  delivery_id: string;
  user_id: string;
  old_status: DeliveryStatus | null;
  new_status: DeliveryStatus;
  note: string | null;
  created_at: string;
};

export type PricingRule = {
  id: string;
  name: string;
  min_km: number;
  max_km: number | null;
  base_price_nis: number;
  price_per_extra_km: number | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type ReceiptUpload = {
  id: string;
  restaurant_id: string;
  uploaded_by_user_id: string;
  image_url: string;
  ocr_raw_text: string;
  extracted_phone: string | null;
  extracted_address: string | null;
  extracted_customer_name: string | null;
  confidence: number;
  created_at: string;
};
