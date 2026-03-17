-- ============================================================
-- LibraryMS — Complete Supabase Database Schema
-- ============================================================
-- HOW TO RUN:
-- 1. Go to https://supabase.com/dashboard
-- 2. Select your project
-- 3. Click "SQL Editor" in the left sidebar
-- 4. Click "+ New query"
-- 5. Paste this ENTIRE script and click "Run" (▶)
-- ============================================================


-- ── STEP 1: Create the role ENUM ──────────────────────────────────────────────
-- Drop and recreate cleanly
DROP TYPE IF EXISTS user_role CASCADE;
CREATE TYPE user_role AS ENUM ('admin', 'staff', 'student');


-- ── STEP 2: Profiles table ────────────────────────────────────────────────────
-- Linked 1-to-1 with auth.users. Created automatically on signup via trigger.
CREATE TABLE IF NOT EXISTS profiles (
  id        UUID        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT        NOT NULL DEFAULT '',
  role      user_role   NOT NULL DEFAULT 'student',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "users_view_own_profile"   ON profiles;
DROP POLICY IF EXISTS "users_update_own_profile" ON profiles;
DROP POLICY IF EXISTS "admins_view_all_profiles" ON profiles;

CREATE POLICY "users_view_own_profile"
  ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "users_update_own_profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Admins can view ALL profiles (for user management pages)
CREATE POLICY "admins_view_all_profiles"
  ON profiles FOR SELECT
  USING (
    (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );


-- ── STEP 3: Auto-create profile on signup ─────────────────────────────────────
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(
      (NEW.raw_user_meta_data->>'role')::user_role,
      'student'
    )
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();


-- ── STEP 4: Notifications table ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title      TEXT        NOT NULL,
  message    TEXT        NOT NULL DEFAULT '',
  read       BOOLEAN     NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "users_view_own_notifications"   ON notifications;
DROP POLICY IF EXISTS "users_update_own_notifications" ON notifications;

CREATE POLICY "users_view_own_notifications"
  ON notifications FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "users_update_own_notifications"
  ON notifications FOR UPDATE USING (auth.uid() = user_id);

-- Enable Realtime for the notification bell
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;


-- ── STEP 5: Seed Admin account ────────────────────────────────────────────────
-- Run THIS BLOCK separately AFTER you have signed up with:
--   Email:    admin@school.edu
--   Password: Admin@1234
-- via the Supabase Dashboard → Authentication → Users → "Add user"
--
-- Then run this to promote that user to admin:
--
--   UPDATE profiles
--   SET role = 'admin', full_name = 'System Administrator'
--   WHERE id = (
--     SELECT id FROM auth.users WHERE email = 'admin@school.edu'
--   );
--
-- (Commented out so you run it manually after creating the user)


-- ── STEP 6: Promote a user to Staff (run per staff member) ───────────────────
-- UPDATE profiles
-- SET role = 'staff', full_name = 'Staff Member Name'
-- WHERE id = (
--   SELECT id FROM auth.users WHERE email = 'staff@school.edu'
-- );


-- ── STEP 7: Verify tables were created ───────────────────────────────────────
-- After running, you should see these tables in Table Editor:
--   ✅ profiles
--   ✅ notifications
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
