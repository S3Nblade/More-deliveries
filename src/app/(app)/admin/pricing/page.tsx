import { Section, Shell } from "@/components/ui";
import { defaultPricingRules } from "@/lib/pricing";

export default function AdminPricingPage() {
  return (
    <Shell>
      <h1 className="text-3xl font-black">מחירון</h1>
      <Section title="טבלת תמחור פעילה">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-right text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="p-3">שם</th>
                <th className="p-3">מינימום ק״מ</th>
                <th className="p-3">מקסימום ק״מ</th>
                <th className="p-3">מחיר בסיס</th>
                <th className="p-3">תוספת לק״מ נוסף</th>
              </tr>
            </thead>
            <tbody>
              {defaultPricingRules.map((rule) => (
                <tr key={rule.id} className="border-b border-slate-100">
                  <td className="p-3 font-bold">{rule.name}</td>
                  <td className="p-3">{rule.min_km}</td>
                  <td className="p-3">{rule.max_km ?? "ללא"}</td>
                  <td className="p-3">₪{rule.base_price_nis}</td>
                  <td className="p-3">{rule.price_per_extra_km ? `₪${rule.price_per_extra_km}` : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="תוספות אופציונליות">
        <div className="grid gap-3 sm:grid-cols-3">
          {["תוספת לילה", "תוספת גשם", "תוספת כבד/מורכב"].map((label) => (
            <label key={label} className="grid gap-1 text-sm font-bold">
              {label}
              <input className="min-h-12 rounded-lg border border-slate-300 px-3" placeholder="₪0" />
            </label>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
