export type GeocodeResult = {
  lat: number;
  lng: number;
  formattedAddress: string;
};

const knownMockAddresses: Record<string, GeocodeResult> = {
  "דיזנגוף 125, תל אביב": { lat: 32.0806, lng: 34.7746, formattedAddress: "דיזנגוף 125, תל אביב" },
  "אבן גבירול 48, תל אביב": { lat: 32.0782, lng: 34.7812, formattedAddress: "אבן גבירול 48, תל אביב" },
  "הרצל 20, ראשון לציון": { lat: 31.9647, lng: 34.8048, formattedAddress: "הרצל 20, ראשון לציון" },
  "הבילויים 7, גדרה": { lat: 31.8142, lng: 34.7793, formattedAddress: "הבילויים 7, גדרה" },
  "הרצל 15, גדרה": { lat: 31.8158, lng: 34.7774, formattedAddress: "הרצל 15, גדרה" },
};

export async function geocodeAddress(address: string): Promise<GeocodeResult> {
  const normalized = address.trim();
  return knownMockAddresses[normalized] ?? { lat: 32.0853, lng: 34.7818, formattedAddress: normalized };
}

export function estimateDistanceKm(from: { lat: number; lng: number }, to: { lat: number; lng: number }) {
  const earthRadiusKm = 6371;
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

function toRad(value: number) {
  return (value * Math.PI) / 180;
}
