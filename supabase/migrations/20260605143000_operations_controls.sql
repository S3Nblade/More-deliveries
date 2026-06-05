alter table public.users
add column if not exists is_blocked boolean not null default false,
add column if not exists blocked_reason text;

alter table public.deliveries
add column if not exists completed_at timestamptz;

create table if not exists public.courier_payouts (
  id uuid primary key default gen_random_uuid(),
  courier_id uuid not null references public.couriers(id) on delete cascade,
  delivery_id uuid not null references public.deliveries(id) on delete cascade,
  amount_nis numeric(10, 2) not null,
  completed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.billing_entries (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  delivery_id uuid references public.deliveries(id) on delete set null,
  description text not null,
  amount_nis numeric(10, 2) not null,
  status text not null default 'open' check (status in ('open', 'paid', 'disputed')),
  created_at timestamptz not null default now()
);

create table if not exists public.manager_actions (
  id uuid primary key default gen_random_uuid(),
  delivery_id uuid references public.deliveries(id) on delete set null,
  actor_user_id uuid not null references public.users(id) on delete restrict,
  target_user_id uuid references public.users(id) on delete set null,
  type text not null check (type in ('remove_from_courier', 'compensation', 'block_user', 'reassign', 'cancel_delivery')),
  note text not null,
  amount_nis numeric(10, 2),
  created_at timestamptz not null default now()
);

alter table public.courier_payouts enable row level security;
alter table public.billing_entries enable row level security;
alter table public.manager_actions enable row level security;

create policy "courier payout own or admin" on public.courier_payouts
for select using (
  public.current_user_role() = 'admin'
  or courier_id in (select id from public.couriers where user_id = auth.uid())
);

create policy "billing restaurant or admin" on public.billing_entries
for select using (
  public.current_user_role() = 'admin'
  or restaurant_id in (select id from public.restaurants where owner_user_id = auth.uid())
);

create policy "manager action admin read" on public.manager_actions
for select using (public.current_user_role() = 'admin');

create policy "manager action admin insert" on public.manager_actions
for insert with check (public.current_user_role() = 'admin');
