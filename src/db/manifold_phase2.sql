-- Manifold Phase 2: Project Tasks (Milestones)

create table if not exists project_tasks (
  id uuid default uuid_generate_v4() primary key,
  project_id text references projects(id) on delete cascade,
  name text not null,
  weight integer default 0, -- Percentage points (e.g., 20 for 20%)
  status text check (status in ('pending', 'completed')) default 'pending',
  completed_at timestamptz,
  created_at timestamptz default now()
);

-- Enable RLS
alter table project_tasks enable row level security;

-- Policies
create policy "Admin full access tasks" on project_tasks for all using (
  exists (select 1 from admin_users where email = auth.email()) 
  or auth.email() = 'fhloston.cl@gmail.com' -- Fallback for superadmin
);

create policy "Client read access tasks" on project_tasks for select using (
  exists (
    select 1 from projects 
    where projects.id = project_tasks.project_id 
    and projects.client_email = auth.email()
  )
);
