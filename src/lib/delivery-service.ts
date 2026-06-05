import { estimateDistanceKm, geocodeAddress } from "./geocoding";
import { getOcrProvider } from "./ocr";
import { calculateDeliveryPrice } from "./pricing";
import { publicCoordinateOffset } from "./privacy";
import { restaurants } from "./sample-data";
import type { Delivery } from "./types";

export async function createDraftDeliveryFromReceipt(imageUrl: string): Promise<Delivery> {
  const ocr = await getOcrProvider().extractFromImage(imageUrl);
  const restaurant = restaurants[0];
  const geocoded = await geocodeAddress(ocr.address ?? restaurant.address);
  const distanceKm = estimateDistanceKm({ lat: restaurant.lat, lng: restaurant.lng }, geocoded);
  const price = calculateDeliveryPrice(distanceKm);
  const publicCoords = publicCoordinateOffset(geocoded.lat, geocoded.lng);

  return {
    id: `draft-${Date.now()}`,
    restaurant_id: restaurant.id,
    courier_id: null,
    customer_name: ocr.customerName,
    customer_phone: ocr.phone ?? "",
    customer_address: geocoded.formattedAddress,
    exact_lat: geocoded.lat,
    exact_lng: geocoded.lng,
    public_lat: publicCoords.public_lat,
    public_lng: publicCoords.public_lng,
    price_nis: price.priceNis,
    distance_km: distanceKm,
    status: ocr.confidence >= 0.75 ? "open" : "draft",
    receipt_image_url: imageUrl,
    ocr_raw_text: ocr.rawText,
    ocr_confidence: ocr.confidence,
    notes: ocr.notes,
    completed_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
}
