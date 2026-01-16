-- Create app_config if not exists
create table if not exists app_config (
  key text primary key,
  value text,
  description text,
  updated_at timestamptz default now()
);

-- Enable RLS
alter table app_config enable row level security;
create policy "Public read access config" on app_config for select using (true);
create policy "Admin full access config" on app_config for all using (
  exists (select 1 from admin_users where email = auth.email())
);

-- Seed defaults
insert into app_config (key, value, description)
values 
('company_phone', '+56 9 6768 4972', 'WhatsApp and Contact Phone'),
('company_email', 'contacto@bylconstrucciones.cl', 'Main contact email'),
('company_address', 'Puente Alto, Región Metropolitana', 'Display address')
on conflict (key) do nothing;
