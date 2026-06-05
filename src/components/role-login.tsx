import type { LucideIcon } from "lucide-react";
import { Button, Section, Shell } from "@/components/ui";

export function RoleLogin({ title, description, icon: Icon, dashboardHref }: { title: string; description: string; icon: LucideIcon; dashboardHref: string }) {
  return (
    <Shell>
      <div className="mx-auto grid w-full max-w-4xl gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-lg bg-slate-950 p-6 text-white">
          <Icon className="text-emerald-300" size={44} />
          <h1 className="mt-4 text-3xl font-black">{title}</h1>
          <p className="mt-3 text-slate-300">{description}</p>
          <div className="mt-6">
            <Button href={dashboardHref}>כניסה לדמו</Button>
          </div>
        </section>
        <Section title="כניסה מאובטחת">
          <form className="grid gap-4">
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              אימייל
              <input className="min-h-12 rounded-lg border border-slate-300 px-3" placeholder="you@example.com" type="email" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              סיסמה
              <input className="min-h-12 rounded-lg border border-slate-300 px-3" placeholder="••••••••" type="password" />
            </label>
            <Button href={dashboardHref}>התחבר</Button>
            <p className="text-sm text-slate-500">בהמשך המסך הזה יחובר ל-Supabase Auth ויבדוק הרשאות לפי תפקיד.</p>
          </form>
        </Section>
      </div>
    </Shell>
  );
}
