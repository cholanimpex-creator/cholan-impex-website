-- Cholan Impex: Security Hardening
-- 1. Revoke public/anon/authenticated execution of SECURITY DEFINER event trigger function
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;

-- 2. Enforce file size and MIME type restrictions at the Supabase Storage bucket level
update storage.buckets
set
  file_size_limit = 5242880, -- 5 MB
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
where id = 'product-images';

update storage.buckets
set
  file_size_limit = 20971520, -- 20 MB
  allowed_mime_types = array['application/pdf']
where id = 'catalogues';
