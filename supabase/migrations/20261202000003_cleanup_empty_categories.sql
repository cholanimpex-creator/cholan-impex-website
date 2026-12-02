-- Cholan Impex: Auto-cleanup empty non-core categories when their last product is deleted
create or replace function public.cleanup_empty_custom_category()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.category not in ('Indian Coffee', 'Cardamom', 'Custom Spices')
     and not exists (
       select 1 from public.products where category = old.category
     ) then
    delete from public.category_display_products where category_key = old.category;
    delete from public.product_categories where name = old.category;
  end if;
  return old;
end;
$$;

drop trigger if exists products_cleanup_empty_category on public.products;
create trigger products_cleanup_empty_category
  after delete on public.products
  for each row
  execute function public.cleanup_empty_custom_category();

-- Remove empty Pepper category if no products remain under it
delete from public.category_display_products
where category_key = 'Pepper'
  and not exists (select 1 from public.products where category = 'Pepper');

delete from public.product_categories
where id = 'pepper'
  and not exists (select 1 from public.products where category = 'Pepper');
