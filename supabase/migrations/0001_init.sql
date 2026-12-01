-- NutraStation Database Schema
-- Migration: 0001_init.sql

create extension if not exists "pgcrypto";

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,           -- nutraglow | nutrahealth | nutracare | combos
  name text not null,                  -- NutraGlow | NutraHealth | NutraCare | Combos
  description text,
  sort_order int default 0,
  is_active boolean default true
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category_id uuid references categories(id) on delete set null,
  subtitle text,                       -- "Ubtan scrub and face mask, 50 g"
  description text,
  benefits text[] default '{}',
  how_to_use text,
  ingredients text,
  concerns text[] default '{}',        -- tan, oily, acne, dull, immunity, digestion, energy, golden-milk
  helps_with text[] default '{}',      -- shown as tags on cards
  badge text,                          -- Bestseller | New | Save 20%
  image_url text,
  gallery text[] default '{}',
  is_combo boolean default false,
  combo_items text[] default '{}',     -- product slugs
  is_active boolean default true,
  featured boolean default false,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  label text not null,                 -- "50 g"
  price int not null,                  -- PKR, integer
  compare_at_price int,
  sku text,
  stock int default 100,
  sort_order int default 0
);

create sequence if not exists order_number_seq start with 1001;

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null default ('NS' || nextval('order_number_seq')::text),
  status text not null default 'pending', -- pending | confirmed | dispatched | delivered | cancelled | returned
  payment_method text not null default 'cod',
  phone text not null, 
  email text,
  first_name text not null, 
  last_name text,
  address text not null, 
  address2 text, 
  city text not null, 
  postal_code text,
  subtotal int not null, 
  discount int not null default 0, 
  shipping int not null, 
  total int not null,
  discount_code text,
  notes text,
  estimated_delivery text default '2 to 5 working days',
  created_at timestamptz default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id text not null,
  variant_id text not null,
  name text not null, 
  variant_label text, 
  unit_price int not null, 
  qty int not null
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(), 
  product_id uuid references products(id) on delete cascade,
  name text, 
  city text, 
  rating int check (rating between 1 and 5), 
  body text, 
  approved boolean default false, 
  created_at timestamptz default now()
);

create table if not exists hero_slides (
  id uuid primary key default gen_random_uuid(), 
  eyebrow text, 
  title text, 
  subtitle text,
  cta_label text, 
  cta_href text, 
  image_url text, 
  sort_order int default 0, 
  is_active boolean default true
);

create table if not exists ugc_reels (
  id uuid primary key default gen_random_uuid(), 
  caption text, 
  handle text, 
  video_url text,
  poster_url text, 
  product_id uuid references products(id) on delete set null, 
  sort_order int default 0, 
  is_active boolean default true
);

create table if not exists subscribers (
  id uuid primary key default gen_random_uuid(), 
  email text unique not null, 
  created_at timestamptz default now()
);

create table if not exists discount_codes (
  code text primary key, 
  type text check (type in ('percent','fixed')), 
  value int, 
  is_active boolean default true, 
  expires_at timestamptz
);

-- RLS Configuration
alter table categories enable row level security;
alter table products enable row level security;
alter table product_variants enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table reviews enable row level security;
alter table hero_slides enable row level security;
alter table ugc_reels enable row level security;
alter table subscribers enable row level security;
alter table discount_codes enable row level security;

-- Public read policies
create policy "Public can view active categories" on categories for select using (is_active = true);
create policy "Public can view active products" on products for select using (is_active = true);
create policy "Public can view variants of active products" on product_variants for select using (
  exists (select 1 from products where products.id = product_variants.product_id and products.is_active = true)
);
create policy "Public can view active hero slides" on hero_slides for select using (is_active = true);
create policy "Public can view active reels" on ugc_reels for select using (is_active = true);
create policy "Public can view approved reviews" on reviews for select using (approved = true);

-- Public insert policies
create policy "Public can submit reviews" on reviews for insert with check (approved = false);
create policy "Public can subscribe" on subscribers for insert with check (true);
create policy "Public can check active discount codes" on discount_codes for select using (is_active = true);

-- Orders and items: NO public access. Service role key only via server API.

-- Schema, table, and sequence grants
grant usage on schema public to anon, authenticated, service_role;
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
grant select on categories, products, product_variants, hero_slides, ugc_reels, reviews, discount_codes to anon, authenticated;
grant insert on reviews, subscribers to anon, authenticated;
