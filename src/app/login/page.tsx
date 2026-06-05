import { Button, Section, Shell } from "@/components/ui";

export default function LoginPage() {
  return (
    <Shell>
      <div className="mx-auto w-full max-w-md">
        <Section title="כניסה למערכת">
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
