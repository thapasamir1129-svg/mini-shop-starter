-- Products and their choices (colour or cover).
-- Run this once in the Supabase SQL Editor, before supabase/seed.sql.

begin;

-- One row for each item in the shop.
create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,                             -- the name used in the page link
  name text not null,
  description text not null,
  price_paisa integer not null check (price_paisa > 0),  -- 100 paisa = NPR 1
  choice_name text,                                      -- 'Colour' or 'Cover', empty if there is no choice
  sort_order integer not null default 0,                 -- smaller numbers show first
  active boolean not null default true                   -- false hides the product
);

-- One row for each colour or cover. Stock is counted here.
create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id),
  label text not null,
  stock integer not null check (stock >= 0),
  image_path text,
  image_alt text,                                        -- describes the photo for people who cannot see it
  sort_order integer not null default 0,
  active boolean not null default true,
  unique (product_id, label)
);

-- Lock 1: take away every permission, then give back reading only.
revoke all on public.products, public.product_variants from anon, authenticated;
grant select on public.products, public.product_variants to anon, authenticated;

-- Lock 2: row level security. There are no rules for adding, changing or
-- deleting, so those are always refused.
alter table public.products enable row level security;
alter table public.product_variants enable row level security;

create policy "Everyone can read active products"
  on public.products for select
  to anon, authenticated
  using (active);

create policy "Everyone can read active choices of active products"
  on public.product_variants for select
  to anon, authenticated
  using (
    active
    and exists (
      select 1 from public.products
      where products.id = product_variants.product_id and products.active
    )
  );

commit;
