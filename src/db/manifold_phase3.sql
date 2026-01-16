-- Manifold Phase 3: Client Dashboard Upgrade Schema

-- 1. Upgrade Projects Table
alter table projects 
add column if not exists deadline date,
add column if not exists budget_total numeric default 0,
add column if not exists budget_executed numeric default 0,
add column if not exists manager_name text,
add column if not exists manager_photo_url text,
add column if not exists manager_email text;

-- 2. Upgrade Project Tasks (Milestones)
alter table project_tasks
add column if not exists description text,
add column if not exists start_date date,
add column if not exists end_date date;

-- 3. New Table: Project Updates (Activity Feed)
create table if not exists project_updates (
  id uuid default uuid_generate_v4() primary key,
  project_id text references projects(id) on delete cascade,
  title text not null,
  description text,
  update_type text check (update_type in ('info', 'alert', 'milestone', 'payment')) default 'info',
  created_at timestamptz default now()
);

-- RLS for Updates
alter table project_updates enable row level security;

create policy "Admin full access updates" on project_updates for all using (
  exists (select 1 from admin_users where email = auth.email())
  or auth.email() = 'fhloston.cl@gmail.com'
);

create policy "Client read access updates" on project_updates for select using (
  exists (
    select 1 from projects 
    where projects.id = project_updates.project_id 
    and projects.client_email = auth.email()
  )
);
