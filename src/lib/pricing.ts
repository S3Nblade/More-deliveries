import type { PricingRule } from "./types";

export type Surcharges = {
  night?: number;
  rain?: number;
  heavy?: number;
};

export const defaultPricingRules: PricingRule[] = [
  rule("0-2 km", 0, 2, 18, null),
  rule("2-4 km", 2, 4, 22, null),
  rule("4-6 km", 4, 6, 27, null),
  rule("6-8 km", 6, 8, 32, null),
  rule("8+ km", 8, null, 32, 4),
];

function rule(name: string, min: number, max: number | null, price: number, extra: number | null): PricingRule {
  const now = new Date().toISOString();
  return {
    id: name.toLowerCase().replaceAll(" ", "-"),
    name,
    min_km: min,
    max_km: max,
    base_price_nis: price,
    price_per_extra_km: extra,
    is_active: true,
    created_at: now,
    updated_at: now,
  };
}

export function calculateDeliveryPrice(
  distanceKm: number,
  rules: PricingRule[] = defaultPricingRules,
  surcharges: Surcharges = {},
) {
  const activeRules = rules.filter((item) => item.is_active).sort((a, b) => a.min_km - b.min_km);
  const matchingRule =
    activeRules.find((item) => distanceKm >= item.min_km && (item.max_km === null || distanceKm <= item.max_km)) ??
    activeRules[activeRules.length - 1];
  const extraKm = matchingRule.max_km === null ? Math.max(0, Math.ceil(distanceKm - matchingRule.min_km)) : 0;
  const extraCost = extraKm * (matchingRule.price_per_extra_km ?? 0);
  const surchargeTotal = Object.values(surcharges).reduce((sum, value) => sum + (value ?? 0), 0);

  return {
    priceNis: Math.round(matchingRule.base_price_nis + extraCost + surchargeTotal),
    rule: matchingRule,
    surchargeTotal,
  };
}
