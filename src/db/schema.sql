-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Projects (Mirroring static data)
create table if not exists projects (
  id text primary key, -- e.g., 'sotero-del-rio'
  name text not null,
  category text not null,
  location text not null,
  image_url text, -- Main cover image
  status text default 'in_progress',
  progress integer default 0,
  client_email text, -- For RLS linkage
  created_at timestamptz default now()
);

-- RLS for Projects
alter table projects enable row level security;
create policy "Public read access" on projects for select using (true);
create policy "Admin full access" on projects for all using (auth.email() = 'fhloston.cl@gmail.com');

-- 2. Employees (Workforce)
create table if not exists employees (
  id uuid default uuid_generate_v4() primary key,
  first_name text not null,
  last_name text not null,
  role text not null, -- 'Jefe de Terreno', 'Obrero', 'Soldador', etc.
  status text check (status in ('active', 'inactive', 'on_leave')) default 'active',
  project_id text references projects(id),
  compliance_status text default 'ok', -- 'ok', 'warning'
  created_at timestamptz default now()
);

-- RLS for Employees
alter table employees enable row level security;
create policy "Admin full access employees" on employees for all using (auth.email() = 'fhloston.cl@gmail.com');

-- 3. Incidents
create table if not exists incidents (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  severity text check (severity in ('low', 'medium', 'high', 'critical')),
  status text check (status in ('open', 'resolved')) default 'open',
  project_id text references projects(id),
  description text,
  occurred_at timestamptz default now()
);

-- RLS for Incidents
alter table incidents enable row level security;
create policy "Admin full access incidents" on incidents for all using (auth.email() = 'fhloston.cl@gmail.com');

-- 4. Finance Metrics
create table if not exists finance_metrics (
  id uuid default uuid_generate_v4() primary key,
  kpi_key text not null, -- 'monthly_burn_rate', 'total_budget_executed'
  value numeric not null,
  unit text default 'CLP',
  trend_percentage numeric,
  period date,
  created_at timestamptz default now()
);

-- RLS for Finance
alter table finance_metrics enable row level security;
create policy "Admin full access finance" on finance_metrics for all using (auth.email() = 'fhloston.cl@gmail.com');

-- 5. Project Assets (Docs & Photos for Client Portal)
create table if not exists project_assets (
  id uuid default uuid_generate_v4() primary key,
  project_id text references projects(id),
  title text not null,
  file_url text not null, -- Supabase Storage URL
  asset_type text check (asset_type in ('document', 'photo')),
  category text, -- 'Invoice', 'RDI', 'Gallery'
  status text default 'approved',
  visible_to_client boolean default true,
  uploaded_at timestamptz default now()
);

-- RLS for Project Assets
alter table project_assets enable row level security;
-- Admin can do everything
create policy "Admin full access assets" on project_assets for all using (auth.email() = 'fhloston.cl@gmail.com');
-- Client can read ONLY assets for THEIR project (based on client_email in projects table)
create policy "Client read access" on project_assets for select using (
  exists (
    select 1 from projects 
    where projects.id = project_assets.project_id 
    and projects.client_email = auth.email()
  )
);

-- SEED DATA (Initial Population)
insert into projects (id, name, category, location, status, progress, client_email)
values 
('sotero-del-rio', 'Hospital Dr. Sótero del Río', 'Salud', 'Puente Alto, RM', 'in_progress', 85, 'cliente@hospital.cl'),
('manifold-central', 'Centro Distribución Manifold', 'Industrial', 'Quilicura, RM', 'in_progress', 64, 'fhloston.cl@gmail.com'); -- Using your email for testing Manifold

insert into employees (first_name, last_name, role, status, project_id)
values 
('Carlos', 'Méndez', 'Jefe de Terreno', 'active', 'sotero-del-rio'),
('Ana', 'Valenzuela', 'Jefe de Terreno', 'active', 'manifold-central'),
('Roberto', 'Díaz', 'Soldador', 'active', 'sotero-del-rio');

insert into finance_metrics (kpi_key, value, trend_percentage, period)
values 
('monthly_burn_rate', 14200000, 12, now()),
('inventory_alert_count', 3, 0, now());

insert into incidents (title, severity, status, project_id)
values ('Retraso entrega acero', 'medium', 'open', 'sotero-del-rio');
