import { Bike, Building2, LayoutDashboard, ShieldCheck, UploadCloud } from "lucide-react";

const links = [
  { href: "/dashboard", label: "דשבורד", icon: LayoutDashboard },
  { href: "/restaurant/upload", label: "העלאת הזמנה", icon: UploadCloud },
  { href: "/courier/jobs", label: "שליחים", icon: Bike },
  { href: "/admin", label: "ניהול", icon: ShieldCheck },
  { href: "/admin/pricing", label: "מחירון", icon: Building2 },
];

export function AppNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="/dashboard" className="flex items-center gap-2 font-black text-slate-950">
          <span className="grid size-10 place-items-center rounded-lg bg-emerald-600 text-white">MD</span>
          <span>More Deliveries</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a key={link.href} href={link.href} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-950">
                <Icon size={17} />
                {link.label}
              </a>
            );
          })}
        </nav>
        <a href="/login" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700">בחירת כניסה</a>
      </div>
    </header>
  );
}
