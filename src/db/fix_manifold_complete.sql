-- Manifold COMPLETE FIX (Run this to fix everything)

-- 1. Ensure 'project_tasks' exists (Phase 2)
create table if not exists project_tasks (
  id uuid default uuid_generate_v4() primary key,
  project_id text references projects(id) on delete cascade,
  name text not null,
  weight integer default 0,
  status text check (status in ('pending', 'completed')) default 'pending',
  completed_at timestamptz,
  created_at timestamptz default now()
);

-- 2. Add Phase 3 Columns to 'project_tasks' (Safely)
do $$
begin
    if not exists (select 1 from information_schema.columns where table_name = 'project_tasks' and column_name = 'description') then
        alter table project_tasks add column description text;
    end if;
    if not exists (select 1 from information_schema.columns where table_name = 'project_tasks' and column_name = 'start_date') then
        alter table project_tasks add column start_date date;
    end if;
     if not exists (select 1 from information_schema.columns where table_name = 'project_tasks' and column_name = 'end_date') then
        alter table project_tasks add column end_date date;
    end if;
end $$;

-- 3. Add Phase 3 Columns to 'projects' (Safely)
do $$
begin
    if not exists (select 1 from information_schema.columns where table_name = 'projects' and column_name = 'deadline') then
        alter table projects add column deadline date;
    end if;
     if not exists (select 1 from information_schema.columns where table_name = 'projects' and column_name = 'budget_total') then
        alter table projects add column budget_total numeric default 0;
    end if;
     if not exists (select 1 from information_schema.columns where table_name = 'projects' and column_name = 'budget_executed') then
        alter table projects add column budget_executed numeric default 0;
    end if;
     if not exists (select 1 from information_schema.columns where table_name = 'projects' and column_name = 'manager_name') then
        alter table projects add column manager_name text;
    end if;
     if not exists (select 1 from information_schema.columns where table_name = 'projects' and column_name = 'manager_photo_url') then
        alter table projects add column manager_photo_url text;
    end if;
     if not exists (select 1 from information_schema.columns where table_name = 'projects' and column_name = 'manager_email') then
        alter table projects add column manager_email text;
    end if;
end $$;

-- 4. Create 'project_updates' table (Phase 3)
create table if not exists project_updates (
  id uuid default uuid_generate_v4() primary key,
  project_id text references projects(id) on delete cascade,
  title text not null,
  description text,
  update_type text check (update_type in ('info', 'alert', 'milestone', 'payment')) default 'info',
  created_at timestamptz default now()
);

-- 5. Refresh RLS Policies (Safely)
alter table project_tasks enable row level security;
alter table project_updates enable row level security;

-- Drop old policies to avoid conflicts
drop policy if exists "Admin full access tasks" on project_tasks;
drop policy if exists "Client read access tasks" on project_tasks;
drop policy if exists "Admin full access updates" on project_updates;
drop policy if exists "Client read access updates" on project_updates;

-- Re-create Policies
create policy "Admin full access tasks" on project_tasks for all using (
  exists (select 1 from admin_users where email = auth.email())
  or auth.email() = 'fhloston.cl@gmail.com'
);

create policy "Client read access tasks" on project_tasks for select using (
  exists (select 1 from projects where projects.id = project_tasks.project_id and projects.client_email = auth.email())
);

create policy "Admin full access updates" on project_updates for all using (
  exists (select 1 from admin_users where email = auth.email())
  or auth.email() = 'fhloston.cl@gmail.com'
);

create policy "Client read access updates" on project_updates for select using (
  exists (select 1 from projects where projects.id = project_updates.project_id and projects.client_email = auth.email())
);
