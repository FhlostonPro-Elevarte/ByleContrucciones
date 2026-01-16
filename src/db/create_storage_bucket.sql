-- Enable RLS on storage.objects if not already active (usually is)
-- alter table storage.objects enable row level security;

-- 1. Create the 'project-assets' bucket if it doesn't exist
insert into storage.buckets (id, name, public)
values ('project-assets', 'project-assets', true)
on conflict (id) do nothing;

-- 2. Policy: Allow Public Read Access (For Client Dashboard)
create policy "Public Access to Project Assets"
on storage.objects for select
using ( bucket_id = 'project-assets' );

-- 3. Policy: Allow Authenticated Uploads (For Admin)
create policy "Authenticated Uploads"
on storage.objects for insert
to authenticated
with check ( bucket_id = 'project-assets' );

-- 4. Policy: Allow Authenticated Deletes (For Admin)
create policy "Authenticated Deletes"
on storage.objects for delete
to authenticated
using ( bucket_id = 'project-assets' );

-- 5. Policy: Allow Authenticated Updates
create policy "Authenticated Updates"
on storage.objects for update
to authenticated
using ( bucket_id = 'project-assets' );
