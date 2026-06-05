import { z } from "zod";

export const israeliPhoneSchema = z
  .string()
  .trim()
  .regex(/^(\+972|0)([23489]|5\d|7[2-9])-?\d{7}$/, "מספר טלפון ישראלי לא תקין");

export const addressSchema = z
  .string()
  .trim()
  .min(8, "כתובת קצרה מדי")
  .regex(/\d+|רחוב|שדרות|דרך|סמטה/, "הכתובת צריכה לכלול רחוב ומספר או ציון ברור");

export const deliveryConfirmationSchema = z.object({
  customerName: z.string().trim().optional(),
  customerPhone: israeliPhoneSchema,
  customerAddress: addressSchema,
  notes: z.string().trim().optional(),
});

export function normalizeIsraeliPhone(value: string) {
  return value.replaceAll("-", "").replaceAll(" ", "");
}
