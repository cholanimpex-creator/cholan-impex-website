-- Cholan Impex: Protected Default Products, Dynamic Categories & Home Display Configuration
-- Run in Supabase Dashboard -> SQL Editor for project "cholan impex website" (ooefgedzgnnhqzdpnzbc)

-- 1. Add protection flag to public.products
alter table public.products
  add column if not exists is_protected boolean not null default false;

-- Mark the three default products as permanently protected from deletion
update public.products
set is_protected = true
where id in ('arabica', 'robusta', 'cardamom');

-- Enforce protection at RLS level (admins cannot delete protected products)
drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products
  for delete
  to authenticated
  using (
    is_protected = false
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

-- Enforce protection at trigger level as defense-in-depth
create or replace function public.prevent_protected_product_delete()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.is_protected then
    raise exception 'Protected default product "%" (%) cannot be deleted. You can pause it instead.', old.name, old.id;
  end if;
  return old;
end;
$$;

drop trigger if exists products_prevent_protected_delete on public.products;
create trigger products_prevent_protected_delete
  before delete on public.products
  for each row
  execute function public.prevent_protected_product_delete();

-- 2. Dynamic product categories table with admin-controlled display order
create table if not exists public.product_categories (
  id text primary key,
  name text not null unique,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.product_categories enable row level security;

drop policy if exists "Public can view product categories" on public.product_categories;
create policy "Public can view product categories"
  on public.product_categories
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert product categories" on public.product_categories;
create policy "Admins can insert product categories"
  on public.product_categories
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update product categories" on public.product_categories;
create policy "Admins can update product categories"
  on public.product_categories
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

drop policy if exists "Admins can delete product categories" on public.product_categories;
create policy "Admins can delete product categories"
  on public.product_categories
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

grant select on public.product_categories to anon, authenticated;
grant insert, update, delete on public.product_categories to authenticated;

-- Seed required categories in exact initial order (All Products is pinned first in UI)
insert into public.product_categories (id, name, sort_order)
values
  ('indian-coffee', 'Indian Coffee', 1),
  ('cardamom', 'Cardamom', 2),
  ('custom-spices', 'Custom Spices', 3),
  ('pepper', 'Pepper', 4)
on conflict (id) do nothing;

-- Sync any existing product categories into product_categories
insert into public.product_categories (id, name, sort_order)
select
  trim(both '-' from regexp_replace(lower(category), '[^a-z0-9]+', '-', 'g')),
  category,
  100
from public.products
where trim(category) <> ''
on conflict (name) do nothing;

-- 3. Home page displayed products per category (max 6 per category_key)
create table if not exists public.category_display_products (
  id uuid primary key default gen_random_uuid(),
  category_key text not null,
  product_id text not null references public.products(id) on delete cascade,
  display_order integer not null default 1,
  created_at timestamptz not null default now(),
  unique (category_key, product_id)
);

create index if not exists category_display_products_key_order_idx
  on public.category_display_products (category_key, display_order);

alter table public.category_display_products enable row level security;

drop policy if exists "Public can view category display products" on public.category_display_products;
create policy "Public can view category display products"
  on public.category_display_products
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert category display products" on public.category_display_products;
create policy "Admins can insert category display products"
  on public.category_display_products
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update category display products" on public.category_display_products;
create policy "Admins can update category display products"
  on public.category_display_products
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

drop policy if exists "Admins can delete category display products" on public.category_display_products;
create policy "Admins can delete category display products"
  on public.category_display_products
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

grant select on public.category_display_products to anon, authenticated;
grant insert, update, delete on public.category_display_products to authenticated;

-- Enforce max 6 products per category_key on the backend
create or replace function public.enforce_max_six_display_products()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  current_count integer;
begin
  select count(*)
  into current_count
  from public.category_display_products
  where category_key = new.category_key
    and id <> coalesce(new.id, '00000000-0000-0000-0000-000000000000'::uuid);

  if current_count >= 6 then
    raise exception 'Maximum of 6 displayed products allowed for category "%".', new.category_key;
  end if;

  return new;
end;
$$;

drop trigger if exists category_display_max_six on public.category_display_products;
create trigger category_display_max_six
  before insert or update on public.category_display_products
  for each row
  execute function public.enforce_max_six_display_products();

-- Atomic RPC for admin to save category display selection & order (max 6)
create or replace function public.set_category_display_products(
  p_category_key text,
  p_product_ids text[]
)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  idx integer;
  pid text;
begin
  if not exists (
    select 1 from public.admin_users
    where user_id = (select auth.uid())
  ) then
    raise exception 'Admin access required.';
  end if;

  if coalesce(array_length(p_product_ids, 1), 0) > 6 then
    raise exception 'Cannot display more than 6 products in "%".', p_category_key;
  end if;

  delete from public.category_display_products
  where category_key = p_category_key;

  if p_product_ids is not null then
    for idx in 1 .. coalesce(array_length(p_product_ids, 1), 0) loop
      pid := p_product_ids[idx];
      insert into public.category_display_products (category_key, product_id, display_order)
      values (p_category_key, pid, idx)
      on conflict (category_key, product_id) do update
        set display_order = excluded.display_order;
    end loop;
  end if;
end;
$$;

grant execute on function public.set_category_display_products(text, text[]) to authenticated;

-- Seed initial display selections (up to 6 per category + All Products) if empty
insert into public.category_display_products (category_key, product_id, display_order)
select 'All Products', id, row_number() over (order by sort_order, created_at)
from public.products
where is_active = true
  and not exists (
    select 1 from public.category_display_products where category_key = 'All Products'
  )
order by sort_order, created_at
limit 6;

insert into public.category_display_products (category_key, product_id, display_order)
select category, id, row_number() over (partition by category order by sort_order, created_at)
from (
  select
    id,
    category,
    sort_order,
    created_at,
    row_number() over (partition by category order by sort_order, created_at) as rn
  from public.products
  where is_active = true
) ranked
where rn <= 6
  and not exists (
    select 1 from public.category_display_products cdp where cdp.category_key = ranked.category
  );
