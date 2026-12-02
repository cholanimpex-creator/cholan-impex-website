-- Cholan Impex: Dynamic Product Categories Table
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

insert into public.product_categories (id, name, sort_order)
values
  ('indian-coffee', 'Indian Coffee', 1),
  ('cardamom', 'Cardamom', 2),
  ('custom-spices', 'Custom Spices', 3)
on conflict (id) do nothing;

insert into public.product_categories (id, name, sort_order)
select
  trim(both '-' from regexp_replace(lower(category), '[^a-z0-9]+', '-', 'g')),
  category,
  100
from public.products
where trim(category) <> ''
on conflict (name) do nothing;
