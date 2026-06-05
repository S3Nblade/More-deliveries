import { AlertTriangle, UploadCloud } from "lucide-react";
import { Button, Section, Shell } from "@/components/ui";
import { createDraftDeliveryFromReceipt } from "@/lib/delivery-service";

export default async function RestaurantUploadPage() {
  const draft = await createDraftDeliveryFromReceipt("/receipt-placeholder.svg");
  const needsReview = draft.ocr_confidence < 0.75;
  return (
    <Shell>
      <h1 className="text-3xl font-black">העלאת הזמנה חדשה</h1>
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <Section title="צילום קבלה">
          <div className="grid min-h-72 place-items-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center">
            <div>
              <UploadCloud className="mx-auto text-emerald-600" size={42} />
              <p className="mt-3 text-lg font-black">גרור תמונה או בחר מהטלפון</p>
              <p className="mt-1 text-sm text-slate-500">במצב דמו מופעל Mock OCR ומוחזרת קבלה לדוגמה.</p>
              <div className="mt-4"><Button>בחר תמונה</Button></div>
            </div>
          </div>
        </Section>
        <Section title="אישור פרטים שחולצו">
          {needsReview && (
            <div className="mb-4 flex gap-2 rounded-lg bg-amber-50 p-3 text-sm font-bold text-amber-800">
              <AlertTriangle size={18} /> ביטחון OCR נמוך מ-75%, נדרש אישור ידני לפני פרסום.
            </div>
          )}
          <form className="grid gap-3">
            <label className="grid gap-1 text-sm font-bold">שם לקוח<input className="min-h-12 rounded-lg border border-slate-300 px-3" defaultValue={draft.customer_name ?? ""} /></label>
            <label className="grid gap-1 text-sm font-bold">טלפון<input className="min-h-12 rounded-lg border border-slate-300 px-3" defaultValue={draft.customer_phone} /></label>
            <label className="grid gap-1 text-sm font-bold">כתובת<input className="min-h-12 rounded-lg border border-slate-300 px-3" defaultValue={draft.customer_address} /></label>
            <label className="grid gap-1 text-sm font-bold">הערות<textarea className="min-h-24 rounded-lg border border-slate-300 p-3" defaultValue={draft.notes ?? ""} /></label>
            <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">מרחק: {draft.distance_km} ק״מ · מחיר מוצע: ₪{draft.price_nis} · ביטחון OCR: {Math.round(draft.ocr_confidence * 100)}%</div>
            <Button href="/restaurant/deliveries">צור משלוח</Button>
          </form>
        </Section>
      </div>
    </Shell>
  );
}
