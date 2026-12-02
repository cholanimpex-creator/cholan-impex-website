-- Cholan Impex: Dynamic Product Catalogue PDF Settings & Storage
create table if not exists public.catalogue_settings (
  id text primary key,
  active_source text not null default 'default' check (active_source in ('default', 'custom')),
  custom_pdf_url text,
  custom_pdf_path text,
  custom_pdf_name text,
  updated_at timestamptz not null default now()
);

alter table public.catalogue_settings enable row level security;

create policy "Public can view catalogue settings"
  on public.catalogue_settings for select to anon, authenticated using (true);

create policy "Admins can insert catalogue settings"
  on public.catalogue_settings for insert to authenticated
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can update catalogue settings"
  on public.catalogue_settings for update to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can delete catalogue settings"
  on public.catalogue_settings for delete to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

grant select on public.catalogue_settings to anon, authenticated;
grant insert, update, delete on public.catalogue_settings to authenticated;

insert into public.catalogue_settings (id, active_source)
values ('default', 'default')
on conflict (id) do nothing;

-- Public storage bucket for custom catalogue PDFs
insert into storage.buckets (id, name, public)
values ('catalogues', 'catalogues', true)
on conflict (id) do nothing;

create policy "Public can view catalogues"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'catalogues');

create policy "Admins can upload catalogues"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'catalogues'
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

create policy "Admins can update catalogues"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'catalogues'
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  )
  with check (
    bucket_id = 'catalogues'
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

create policy "Admins can delete catalogues"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'catalogues'
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );
