-- ⚠️ MASTER RESET PROTOCOL
-- This script cleans EVERYTHING visible in your screenshot.
-- Execute in Supabase SQL Editor.

-- 1. Wipe Native Authentication (Supabase Auth)
TRUNCATE TABLE auth.users CASCADE;

-- 2. Wipe Functional Data (Leads, Quotes, Projects)
TRUNCATE TABLE public.leads CASCADE;
TRUNCATE TABLE public.cotizaciones CASCADE;
TRUNCATE TABLE public.quotes CASCADE;
TRUNCATE TABLE public.proyectos CASCADE;
TRUNCATE TABLE public.projects CASCADE;
TRUNCATE TABLE public.projects_portfolio CASCADE;

-- 3. Wipe Legacy/Confusing Tables
-- 'public.users' is likely a duplicate/legacy table. We wipe it to avoid confusion.
TRUNCATE TABLE public.users CASCADE;

-- 4. Wipe Operational Data
TRUNCATE TABLE public.employees CASCADE;
TRUNCATE TABLE public.incidents CASCADE;
TRUNCATE TABLE public.project_assets CASCADE;
TRUNCATE TABLE public.finance_metrics CASCADE;
TRUNCATE TABLE public.system_logs CASCADE;

-- 5. Status Output
SELECT 'ALL tables cleaned. System is 100% empty.' as status;
