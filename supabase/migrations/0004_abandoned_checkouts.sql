create table if not exists abandoned_checkouts (
  id uuid primary key default gen_random_uuid(),
  checkout_session_id text not null unique,
  phone text not null,
  name text not null default '',
  email text,
  address text not null default '',
  city text not null default '',
  items jsonb not null default '[]'::jsonb,
  product_amount integer not null default 0,
  delivery integer not null default 0,
  total_cod integer not null default 0,
  status text not null default 'abandoned' check (status in ('abandoned', 'converted')),
  contacted boolean not null default false,
  contacted_at timestamptz,
  order_id text,
  order_number text,
  converted_at timestamptz,
  first_seen_at timestamptz not null default now(),
  last_updated_at timestamptz not null default now()
);

create index if not exists idx_abandoned_checkouts_status_updated
  on abandoned_checkouts(status, last_updated_at desc);

create index if not exists idx_abandoned_checkouts_phone
  on abandoned_checkouts(phone);

alter table abandoned_checkouts enable row level security;

-- Abandoned checkouts: admin portal only via service role key.
grant all privileges on table abandoned_checkouts to service_role;
