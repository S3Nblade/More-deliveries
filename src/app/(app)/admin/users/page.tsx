import { Button, Section, Shell } from "@/components/ui";
import { couriers, restaurants, users } from "@/lib/sample-data";

export default function AdminUsersPage() {
  return (
    <Shell>
      <h1 className="text-3xl font-black">משתמשים, מסעדות ושליחים</h1>
      <Section title="משתמשים">
        <div className="grid gap-2">
          {users.map((user) => (
            <div key={user.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
              <div>
                <p className="font-black">{user.full_name}</p>
                <p className="text-sm text-slate-500">{user.email} · {user.phone}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{user.role}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="מסעדות">
        <div className="grid gap-2">
          {restaurants.map((restaurant) => <p key={restaurant.id} className="rounded-lg border border-slate-200 p-3 font-bold">{restaurant.name} · {restaurant.address}</p>)}
        </div>
      </Section>
      <Section title="שליחים">
        <div className="grid gap-2">
          {couriers.map((courier) => (
            <div key={courier.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3">
              <p className="font-bold">{courier.display_name} · {courier.vehicle_type} · {courier.is_active ? "פעיל" : "לא פעיל"}</p>
              <div className="flex gap-2">
                <Button variant="secondary">פיצוי</Button>
                <Button variant="danger">חסום</Button>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
