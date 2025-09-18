/*
  # Disable RLS Policies for Demo Version
  
  This migration disables Row Level Security policies to create an open demo version.
  
  ## WARNING: DEMO VERSION ONLY
  This removes all security restrictions and should NEVER be used in production.
  
  ## Changes Made:
  1. Disable RLS on all tables
  2. Remove all existing policies
  3. Grant public access to all tables
  
  ## Tables Affected:
  - users
  - clients  
  - events
  - incomes
  - expenses
  - activity_log
*/

-- DISABLE ROW LEVEL SECURITY ON ALL TABLES
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE clients DISABLE ROW LEVEL SECURITY;
ALTER TABLE events DISABLE ROW LEVEL SECURITY;
ALTER TABLE incomes DISABLE ROW LEVEL SECURITY;
ALTER TABLE expenses DISABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log DISABLE ROW LEVEL SECURITY;

-- DROP ALL EXISTING RLS POLICIES

-- Users table policies
DROP POLICY IF EXISTS "administrators_full_access" ON users;
DROP POLICY IF EXISTS "users_read_own_profile" ON users;

-- Clients table policies
DROP POLICY IF EXISTS "admin_ejecutivo_manage_clients" ON clients;
DROP POLICY IF EXISTS "authenticated_read_clients" ON clients;
DROP POLICY IF EXISTS "Administrators and Ejecutivos can manage clients" ON clients;
DROP POLICY IF EXISTS "Authenticated users can read clients" ON clients;

-- Events table policies
DROP POLICY IF EXISTS "admin_ejecutivo_manage_events" ON events;
DROP POLICY IF EXISTS "authenticated_read_events" ON events;
DROP POLICY IF EXISTS "Administrators and Ejecutivos can manage events" ON events;
DROP POLICY IF EXISTS "Authenticated users can read events" ON events;

-- Incomes table policies
DROP POLICY IF EXISTS "admin_ejecutivo_manage_incomes" ON incomes;
DROP POLICY IF EXISTS "authenticated_read_incomes" ON incomes;
DROP POLICY IF EXISTS "Administrators and Ejecutivos can manage incomes" ON incomes;
DROP POLICY IF EXISTS "Authenticated users can read incomes" ON incomes;

-- Expenses table policies
DROP POLICY IF EXISTS "admin_ejecutivo_manage_expenses" ON expenses;
DROP POLICY IF EXISTS "authenticated_read_expenses" ON expenses;
DROP POLICY IF EXISTS "Administrators and Ejecutivos can manage expenses" ON expenses;
DROP POLICY IF EXISTS "Authenticated users can read expenses" ON expenses;

-- Activity log policies
DROP POLICY IF EXISTS "admin_read_activity_logs" ON activity_log;
DROP POLICY IF EXISTS "system_insert_activity_logs" ON activity_log;
DROP POLICY IF EXISTS "Administrators can read activity logs" ON activity_log;
DROP POLICY IF EXISTS "System can insert activity logs" ON activity_log;

-- GRANT PUBLIC ACCESS TO ALL TABLES FOR DEMO
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO anon;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO anon;
GRANT USAGE ON SCHEMA public TO anon;

-- GRANT AUTHENTICATED USER ACCESS
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- ADD DEMO VERSION INDICATOR
COMMENT ON SCHEMA public IS 'DEMO VERSION - RLS DISABLED - NOT FOR PRODUCTION USE';