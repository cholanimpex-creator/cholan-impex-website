-- Cholan Impex: Admin & Products Catalog Schema
-- Run this in Supabase Dashboard -> SQL Editor for project "cholan impex website" (ooefgedzgnnhqzdpnzbc)

-- 1. Admin users allowlist
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Admins can read own record" on public.admin_users;
create policy "Admins can read own record"
  on public.admin_users
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- 2. Products catalog table
create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null,
  origin text not null default 'India',
  region text not null,
  description text not null,
  grades text not null,
  processing_methods text not null,
  moisture_content text not null,
  available_sizes text,
  specifications text not null,
  packaging text not null,
  moq text not null,
  image text not null,
  alt text not null,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_active_order_idx
  on public.products (is_active, sort_order, created_at);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row
  execute function public.set_updated_at();

alter table public.products enable row level security;

drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products"
  on public.products
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Admins can view all products" on public.products;
create policy "Admins can view all products"
  on public.products
  for select
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products"
  on public.products
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products"
  on public.products
  for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

-- Explicit Data API role grants
grant usage on schema public to anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant select on public.admin_users to authenticated;

-- 3. Seed initial products
insert into public.products (
  id, name, category, origin, region, description, grades,
  processing_methods, moisture_content, available_sizes, specifications,
  packaging, moq, image, alt, is_active, sort_order
)
values
  (
    'arabica',
    'Indian Arabica Coffee',
    'Indian Coffee',
    'India',
    'Chikmagalur, Coorg & Hassan (Karnataka) · Western Ghats',
    'Shade-grown Indian Arabica green coffee beans prized by European roasters for balanced acidity, clean body, and refined aromatic complexity.',
    'Plantation A / AA / AB / PB (Peaberry)',
    'Washed (Wet-Processed) & Natural (Sun-Dried) · Cured & Optical Sorted',
    '10.5% – 12.0% max (confirmed per lot specification)',
    null,
    'Prepared to European Preparation (EP) standards with screen-size sorting, defect grading, and pre-shipment sample approval. EUDR traceability documentation discussed on request.',
    '60 kg export-grade jute bags · optional GrainPro / hermetic inner lining',
    'LCL trial orders (from 1 MT) · 20 ft FCL (18 – 19.2 MT)',
    '/images/products/Raw%20Indian%20Arabica%20Coffee%20Beans.webp',
    'Raw Indian Arabica green coffee beans sourced from Karnataka estates for export',
    true,
    1
  ),
  (
    'robusta',
    'Indian Robusta Coffee',
    'Indian Coffee',
    'India',
    'Coorg, Chikmagalur (Karnataka) & Wayanad (Kerala)',
    'Full-bodied, bold, and distinctively smooth Indian Robusta green coffee beans ideal for espresso blends and specialty instant coffee production.',
    'Robusta Cherry AA / AB · Robusta Parchment AB / PB',
    'Natural (Cherry Sun-Dried) & Washed (Parchment) · Optical Sorted',
    '11.0% – 12.5% max (confirmed per lot specification)',
    null,
    'Dense beans with clean cup profile, low defect tolerance, and consistent roast performance. Pre-shipment moisture and screen reports provided prior to container loading.',
    '60 kg export-grade jute bags · optional protective inner lining or bulk container liner',
    'LCL trial orders (from 1 MT) · 20 ft FCL (18 – 19.2 MT)',
    '/images/products/Raw%20Indian%20Robusta%20Coffee%20Beans.webp',
    'Raw Indian Robusta green coffee beans prepared for international B2B export',
    true,
    2
  ),
  (
    'cardamom',
    'Green Cardamom',
    'Cardamom',
    'India',
    'Idukki (Cardamom Hills, Kerala) & Bodinayakanur (Tamil Nadu)',
    'Vibrant, aromatic Indian Green Cardamom pods harvested at peak maturity and cured to preserve deep emerald colour and high essential oil content.',
    'AGEB (Alleppey Green Extra Bold) · AGB (Bold) · AGS (Superior)',
    'Controlled-temperature curing, machine cleaning, and colour/size grading',
    '10.0% – 11.0% max (export-safe moisture level)',
    '6 mm · 7 mm · 8 mm · 8.5 mm+ Bold',
    'High volatile oil aroma, uniform pod sizing, zero artificial colouring, and clean stalk-trimmed presentation tailored to European and Middle Eastern food-grade standards.',
    '5 kg, 10 kg & 25 kg vacuum-packed pouches or food-grade poly-lined cartons & jute',
    'Flexible LCL trial shipments (from 250 kg) · Full Container Loads (FCL)',
    '/images/products/Green_Cardamom.webp',
    'Vibrant South Indian green cardamom pods graded for international export',
    true,
    3
  )
on conflict (id) do nothing;

-- 4. Public storage bucket for product images
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'product-images');

drop policy if exists "Admins can upload product images" on storage.objects;
create policy "Admins can upload product images"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'product-images'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update product images" on storage.objects;
create policy "Admins can update product images"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'product-images'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  )
  with check (
    bucket_id = 'product-images'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete product images" on storage.objects;
create policy "Admins can delete product images"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'product-images'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

-- 5. Grant admin access to cholanimpex@gmail.com
insert into public.admin_users (user_id, email)
values ('bd479c13-164c-48ee-a1a0-a49bf36f90f4', 'cholanimpex@gmail.com')
on conflict (user_id) do nothing;
