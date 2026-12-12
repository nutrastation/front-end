alter table reviews drop constraint if exists reviews_product_id_fkey;

alter table reviews
  alter column product_id type text using coalesce(product_id::text, '');

alter table reviews
  add column if not exists product_slug text not null default '';

alter table reviews
  add column if not exists product_name text;

alter table reviews
  add column if not exists title text;

alter table reviews
  alter column approved set default true;

create index if not exists idx_reviews_product_approved_created
  on reviews(product_id, approved, created_at desc);
