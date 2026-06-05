create type user_role as enum ('admin', 'restaurant', 'courier');
create type delivery_status as enum ('draft', 'open', 'accepted', 'picked_up', 'delivered', 'cancelled', 'problem');

create table public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  full_name text not null,
  phone text not null,
  role user_role not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.restaurants (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  address text not null,
  phone text not null,
  lat double precision not null,
  lng double precision not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.couriers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  display_name text not null,
  phone text not null,
  vehicle_type text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.deliveries (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  courier_id uuid references public.couriers(id) on delete set null,
  customer_name text,
  customer_phone text not null,
  customer_address text not null,
  exact_lat double precision not null,
  exact_lng double precision not null,
  public_lat double precision not null,
  public_lng double precision not null,
  price_nis numeric(10, 2) not null,
  distance_km numeric(8, 2),
  status delivery_status not null default 'draft',
  receipt_image_url text not null,
  ocr_raw_text text not null,
  ocr_confidence numeric(4, 3) not null default 0,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.delivery_status_events (
  id uuid primary key default gen_random_uuid(),
  delivery_id uuid not null references public.deliveries(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete restrict,
  old_status delivery_status,
  new_status delivery_status not null,
  note text,
  created_at timestamptz not null default now()
);

create table public.pricing_rules (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  min_km numeric(8, 2) not null,
  max_km numeric(8, 2),
  base_price_nis numeric(10, 2) not null,
  price_per_extra_km numeric(10, 2),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.receipt_uploads (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  uploaded_by_user_id uuid not null references public.users(id) on delete restrict,
  image_url text not null,
  ocr_raw_text text not null,
  extracted_phone text,
  extracted_address text,
  extracted_customer_name text,
  confidence numeric(4, 3) not null default 0,
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  delivery_id uuid references public.deliveries(id) on delete cascade,
  type text not null,
  title text not null,
  message text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index deliveries_status_idx on public.deliveries(status);
create index deliveries_restaurant_idx on public.deliveries(restaurant_id);
create index deliveries_courier_idx on public.deliveries(courier_id);

alter table public.users enable row level security;
alter table public.restaurants enable row level security;
alter table public.couriers enable row level security;
alter table public.deliveries enable row level security;
alter table public.delivery_status_events enable row level security;
alter table public.pricing_rules enable row level security;
alter table public.receipt_uploads enable row level security;
alter table public.notifications enable row level security;

create or replace function public.current_user_role()
returns user_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.users where id = auth.uid()
$$;

create policy "users self or admin read" on public.users
for select using (id = auth.uid() or public.current_user_role() = 'admin');

create policy "admin manage users" on public.users
for all using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');

create policy "restaurants visible by owner admin courier" on public.restaurants
for select using (owner_user_id = auth.uid() or public.current_user_role() in ('admin', 'courier'));

create policy "admin manage restaurants" on public.restaurants
for all using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');

create policy "couriers visible to admin and self" on public.couriers
for select using (user_id = auth.uid() or public.current_user_role() = 'admin');

create policy "admin manage couriers" on public.couriers
for all using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');

create policy "deliveries read by role" on public.deliveries
for select using (
  public.current_user_role() = 'admin'
  or restaurant_id in (select id from public.restaurants where owner_user_id = auth.uid())
  or status = 'open'
  or courier_id in (select id from public.couriers where user_id = auth.uid())
);

create policy "restaurants create deliveries" on public.deliveries
for insert with check (
  restaurant_id in (select id from public.restaurants where owner_user_id = auth.uid())
  or public.current_user_role() = 'admin'
);

create policy "delivery updates by admin owner assigned courier" on public.deliveries
for update using (
  public.current_user_role() = 'admin'
  or restaurant_id in (select id from public.restaurants where owner_user_id = auth.uid())
  or courier_id in (select id from public.couriers where user_id = auth.uid())
) with check (
  public.current_user_role() = 'admin'
  or restaurant_id in (select id from public.restaurants where owner_user_id = auth.uid())
  or courier_id in (select id from public.couriers where user_id = auth.uid())
);

create policy "pricing read active" on public.pricing_rules
for select using (is_active or public.current_user_role() = 'admin');

create policy "pricing admin manage" on public.pricing_rules
for all using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');

create policy "receipt uploads owner admin" on public.receipt_uploads
for select using (
  public.current_user_role() = 'admin'
  or restaurant_id in (select id from public.restaurants where owner_user_id = auth.uid())
);

create policy "receipt uploads insert owner admin" on public.receipt_uploads
for insert with check (
  public.current_user_role() = 'admin'
  or restaurant_id in (select id from public.restaurants where owner_user_id = auth.uid())
);

create policy "notifications own" on public.notifications
for select using (user_id = auth.uid() or public.current_user_role() = 'admin');
