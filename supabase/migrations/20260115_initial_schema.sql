-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Leads Table (Captura de prospectos)
create table leads_proyectos (
  id uuid primary key default uuid_generate_v4(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  full_name text not null,
  rubric text not null, -- 'Industrial', 'Salud', 'Domiciliario', 'Otro'
  m2_estimated numeric,
  email text not null,
  phone text,
  status text default 'new' check (status in ('new', 'contacted', 'qualified', 'rejected')),
  notes text
);

-- 2. Portfolio Table (Obras históricas)
create table portfolio_historico (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  client text not null,
  location text not null, -- Comuna / Ciudad
  year integer not null,
  description text not null,
  category text not null check (category in ('Industrial', 'Salud', 'Domiciliario', 'Especialidades')),
  images text[] default array[]::text[], -- Array of URLs
  is_featured boolean default false
);

-- 3. Projects/Manifold Table (Tracking de obras activas)
create table active_projects (
  id uuid primary key default uuid_generate_v4(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  client_email text not null, -- Used for Magic Link mapping
  project_name text not null,
  status text default 'active' check (status in ('active', 'completed', 'paused'))
);

-- 4. Manifold Updates (Hitos y Visto Bueno)
create table manifold_updates (
  id uuid primary key default uuid_generate_v4(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  project_id uuid references active_projects(id) on delete cascade not null,
  stage_name text not null,
  progress_percentage integer not null check (progress_percentage between 0 and 100),
  supervisor_notes text,
  photos text[] default array[]::text[],
  approved_by_client_at timestamp with time zone -- Null until approved
);

-- RLS Policies

-- Enable RLS
alter table leads_proyectos enable row level security;
alter table portfolio_historico enable row level security;
alter table active_projects enable row level security;
alter table manifold_updates enable row level security;

-- Policies for leads_proyectos
create policy "Public can insert leads" on leads_proyectos for insert with check (true);
create policy "Admins can view leads" on leads_proyectos for select using (auth.role() = 'authenticated'); -- Simplified for demo

-- Policies for portfolio_historico
create policy "Public can view portfolio" on portfolio_historico for select using (true);
create policy "Admins can manage portfolio" on portfolio_historico for all using (auth.role() = 'authenticated');

-- Policies for active_projects
create policy "Clients can view their own project" on active_projects for select using (email = auth.jwt() ->> 'email'); 
-- Note: This assumes email mapping. In real prod, link to auth.users.id is better, but email is specified for magic link simplicity.

-- Policies for manifold_updates
create policy "Clients can view their project updates" on manifold_updates for select using (
  exists (
    select 1 from active_projects 
    where active_projects.id = manifold_updates.project_id 
    and active_projects.client_email = (auth.jwt() ->> 'email')
  )
);
create policy "Clients can approve updates" on manifold_updates for update using (
    exists (
    select 1 from active_projects 
    where active_projects.id = manifold_updates.project_id 
    and active_projects.client_email = (auth.jwt() ->> 'email')
  )
);
