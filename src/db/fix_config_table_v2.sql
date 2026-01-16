-- Fix: Add missing column 'description' if it doesn't exist
do $$
begin
    if not exists (select 1 from information_schema.columns where table_name = 'app_config' and column_name = 'description') then
        alter table app_config add column description text;
    end if;
end $$;

-- Enable RLS (Just in case)
alter table app_config enable row level security;

-- Policies (Drop first to avoid errors)
drop policy if exists "Public read access config" on app_config;
create policy "Public read access config" on app_config for select using (true);

drop policy if exists "Admin full access config" on app_config;
create policy "Admin full access config" on app_config for all using (
  exists (select 1 from admin_users where email = auth.email())
);

-- Seed defaults (Upsert)
insert into app_config (key, value, description)
values 
('company_phone', '+56 9 6768 4972', 'WhatsApp and Contact Phone'),
('company_email', 'contacto@bylconstrucciones.cl', 'Main contact email'),
('company_address', 'Puente Alto, Región Metropolitana', 'Display address')
on conflict (key) do update set
  value = excluded.value,
  description = excluded.description;
