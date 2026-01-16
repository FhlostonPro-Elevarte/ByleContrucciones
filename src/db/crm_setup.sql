-- ==========================================
-- 🧹 LIMPIEZA ABSOLUTA (ZERO SLATE)
-- ==========================================
-- Eliminamos TODO lo que no sea esencial para la operación actual.
-- Adiós tablas de prueba y calculadoras futuras.

DROP TABLE IF EXISTS public.users;            -- Legacy
DROP TABLE IF EXISTS public.proyectos;        -- Legacy
DROP TABLE IF EXISTS public.cotizaciones;     -- Legacy
DROP TABLE IF EXISTS public.unit_prices;      -- Calculadora (Eliminado por solicitud)
DROP TABLE IF EXISTS public.services_pricing; -- Calculadora (Eliminado por solicitud)

-- ==========================================
-- 🏗️ SISTEMA CENTRAL: PERFILES (PROFILES)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'client', -- 'client' o 'admin'
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Políticas
DROP POLICY IF EXISTS "Admin full access profiles" ON public.profiles;
CREATE POLICY "Admin full access profiles" ON public.profiles 
FOR ALL USING (exists (select 1 from public.admin_users where email = auth.email()));

DROP POLICY IF EXISTS "User self access" ON public.profiles;
CREATE POLICY "User self access" ON public.profiles 
FOR ALL USING (auth.uid() = id);

-- Trigger Automático (Auto-Perfil)
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name', 'client')
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ==========================================
-- 🚀 SISTEMA CRM: LEADS (Nueva Versión)
-- ==========================================
DROP TABLE IF EXISTS public.leads; -- Borrón y cuenta nueva

CREATE TABLE public.leads (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT,
  status TEXT DEFAULT 'new',      -- 'new', 'contacted', 'qualified', 'converted'
  source TEXT DEFAULT 'web_form', -- 'web_form', 'chatbot', 'referral'
  notes TEXT,                     -- Bitácora interna del admin
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Admin Control Total
CREATE POLICY "Admin access leads" ON public.leads 
FOR ALL USING (exists (select 1 from public.admin_users where email = auth.email()));

-- Acceso Público para el Formulario (Solo Insertar)
CREATE POLICY "Public insert leads" ON public.leads 
FOR INSERT WITH CHECK (true);

-- ==========================================
-- 🔐 SEGURIDAD: Conectar todo al Admin Dinámico
-- ==========================================

DROP POLICY IF EXISTS "Admin full access dynamic" ON public.projects;
CREATE POLICY "Admin full access dynamic" ON public.projects 
FOR ALL USING (exists (select 1 from public.admin_users where email = auth.email()));

DROP POLICY IF EXISTS "Admin full access dynamic employees" ON public.employees;
CREATE POLICY "Admin full access dynamic employees" ON public.employees 
FOR ALL USING (exists (select 1 from public.admin_users where email = auth.email()));

DROP POLICY IF EXISTS "Admin full access dynamic assets" ON public.project_assets;
CREATE POLICY "Admin full access dynamic assets" ON public.project_assets 
FOR ALL USING (exists (select 1 from public.admin_users where email = auth.email()));
