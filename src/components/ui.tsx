import clsx from "clsx";
import type { ReactNode } from "react";
import type { DeliveryStatus } from "@/lib/types";

export function Shell({ children }: { children: ReactNode }) {
  return <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">{children}</main>;
}

export function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-slate-950">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Button({ children, href, variant = "primary" }: { children: ReactNode; href?: string; variant?: "primary" | "secondary" | "danger" }) {
  const className = clsx(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-bold transition",
    variant === "primary" && "bg-emerald-600 text-white hover:bg-emerald-700",
    variant === "secondary" && "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100",
    variant === "danger" && "bg-rose-600 text-white hover:bg-rose-700",
  );

  if (href) return <a className={className} href={href}>{children}</a>;
  return <button className={className}>{children}</button>;
}

export function StatusBadge({ status }: { status: DeliveryStatus }) {
  const labels: Record<DeliveryStatus, string> = {
    draft: "טיוטה",
    open: "פתוח",
    accepted: "התקבל",
    picked_up: "נאסף",
    delivered: "נמסר",
    cancelled: "בוטל",
    problem: "בעיה",
  };
  const colors: Record<DeliveryStatus, string> = {
    draft: "bg-amber-100 text-amber-800",
    open: "bg-sky-100 text-sky-800",
    accepted: "bg-violet-100 text-violet-800",
    picked_up: "bg-indigo-100 text-indigo-800",
    delivered: "bg-emerald-100 text-emerald-800",
    cancelled: "bg-slate-200 text-slate-700",
    problem: "bg-rose-100 text-rose-800",
  };
  return <span className={clsx("rounded-full px-3 py-1 text-xs font-bold", colors[status])}>{labels[status]}</span>;
}

export function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-black text-slate-950">{value}</p>
    </div>
  );
}
