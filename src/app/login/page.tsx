import { Bike, ShieldCheck, Store } from "lucide-react";
import { Button, Section, Shell } from "@/components/ui";

export default function LoginPage() {
  const roles = [
    { href: "/login/manager", title: "כניסת מנהל", text: "דיספאצ׳, שליחים, מסעדות, פיצויים וחסימות", icon: ShieldCheck },
    { href: "/login/restaurant", title: "כניסת מסעדה", text: "העלאת קבלות, משימות ידניות וחובות פתוחים", icon: Store },
    { href: "/login/courier", title: "כניסת שליח", text: "משלוחים פתוחים, ניווט, ביטולים ורווחים", icon: Bike },
  ];

  return (
    <Shell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <section className="rounded-lg bg-slate-950 p-6 text-white shadow-sm">
          <p className="text-sm font-bold text-emerald-300">More Deliveries</p>
          <h1 className="mt-2 text-3xl font-black">בחר סוג כניסה</h1>
          <p className="mt-3 max-w-xl text-slate-300">שלוש חוויות עבודה נפרדות: מנהל, מסעדה ושליח. כרגע זה מצב דמו, ובהמשך כל כפתור יחובר ל-Supabase Auth לפי תפקיד.</p>
          <div className="mt-6 grid gap-3">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <a key={role.href} href={role.href} className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/10 p-4 hover:bg-white/15">
                  <span>
                    <span className="block text-lg font-black">{role.title}</span>
                    <span className="mt-1 block text-sm text-slate-300">{role.text}</span>
                  </span>
                  <Icon className="shrink-0 text-emerald-300" />
                </a>
              );
            })}
          </div>
        </section>
        <Section title="כניסה עם אימייל">
          <form className="grid gap-4">
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              אימייל
              <input className="min-h-12 rounded-lg border border-slate-300 px-3" placeholder="you@example.com" type="email" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              סיסמה
              <input className="min-h-12 rounded-lg border border-slate-300 px-3" placeholder="••••••••" type="password" />
            </label>
            <Button href="/dashboard">כניסה</Button>
            <p className="text-sm text-slate-500">ב-MVP ההתחברות מיועדת ל-Supabase Auth. ללא משתני סביבה מוצגים נתוני דמו.</p>
          </form>
        </Section>
      </div>
    </Shell>
  );
}
