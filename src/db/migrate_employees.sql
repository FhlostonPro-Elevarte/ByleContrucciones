-- Add precise data fields to employees table
ALTER TABLE public.employees ADD COLUMN IF NOT EXISTS rut TEXT;
ALTER TABLE public.employees ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE public.employees ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.employees ADD COLUMN IF NOT EXISTS specialty TEXT;

-- Update RLS if needed (already has Admin Full Access)
-- Ensure 'rut' is unique if desired, or leave flexible
-- ALTER TABLE public.employees ADD CONSTRAINT unique_rut UNIQUE (rut);
