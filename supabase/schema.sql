-- ============================================================
-- LibraryMS — Complete Unified Database Schema
-- ============================================================
-- HOW TO RUN:
--   1. Go to https://supabase.com/dashboard
--   2. Open your project → SQL Editor → + New query
--   3. Paste this ENTIRE script and click Run (▶)
--   4. You should see "Success" and all tables in Table Editor
-- ============================================================


-- ══════════════════════════════════════════════════════════════
-- SECTION 1 — ENUMS
-- ══════════════════════════════════════════════════════════════

DROP TYPE IF EXISTS user_role         CASCADE;
DROP TYPE IF EXISTS borrow_status     CASCADE;
DROP TYPE IF EXISTS fine_status       CASCADE;
DROP TYPE IF EXISTS reservation_status CASCADE;

CREATE TYPE user_role          AS ENUM ('admin', 'staff', 'student');
CREATE TYPE borrow_status      AS ENUM ('borrowed', 'returned', 'overdue');
CREATE TYPE fine_status        AS ENUM ('unpaid', 'paid', 'waived');
CREATE TYPE reservation_status AS ENUM ('pending', 'ready', 'expired', 'cancelled');


-- ══════════════════════════════════════════════════════════════
-- SECTION 2 — CORE TABLES
-- ══════════════════════════════════════════════════════════════

-- ── 2.1 profiles ─────────────────────────────────────────────
-- Auto-created via trigger on auth.users INSERT
CREATE TABLE IF NOT EXISTS profiles (
  id          UUID        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name   TEXT        NOT NULL DEFAULT '',
  role        user_role   NOT NULL DEFAULT 'student',
  student_id  TEXT,                        -- e.g. STU-2024-001
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_own"        ON profiles;
DROP POLICY IF EXISTS "profiles_select_admin"       ON profiles;
DROP POLICY IF EXISTS "profiles_update_own_name"    ON profiles;
DROP POLICY IF EXISTS "profiles_update_role_admin"  ON profiles;

-- Every user can read their own profile
CREATE POLICY "profiles_select_own"
  ON profiles FOR SELECT USING (auth.uid() = id);

-- Admins can read ALL profiles
CREATE POLICY "profiles_select_admin"
  ON profiles FOR SELECT
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- Users can update their own profile but NOT the role column
CREATE POLICY "profiles_update_own_name"
  ON profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id
    AND role = (SELECT role FROM profiles WHERE id = auth.uid())  -- role unchanged
  );

-- ONLY admins can promote/demote roles
CREATE POLICY "profiles_update_role_admin"
  ON profiles FOR UPDATE
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');


-- ── 2.2 notifications ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title       TEXT        NOT NULL,
  message     TEXT        NOT NULL DEFAULT '',
  read        BOOLEAN     NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "notifs_select_own"  ON notifications;
DROP POLICY IF EXISTS "notifs_update_own"  ON notifications;
DROP POLICY IF EXISTS "notifs_insert_staff" ON notifications;

CREATE POLICY "notifs_select_own"
  ON notifications FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "notifs_update_own"
  ON notifications FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "notifs_insert_staff"
  ON notifications FOR INSERT
  WITH CHECK (
    (SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin', 'staff')
  );

-- Enable realtime for the notification bell
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;


-- ── 2.3 authors ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS authors (
  id          SERIAL      PRIMARY KEY,
  name        TEXT        NOT NULL,
  bio         TEXT        NOT NULL DEFAULT '',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE authors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "authors_select_all"     ON authors;
DROP POLICY IF EXISTS "authors_insert_staff"   ON authors;
DROP POLICY IF EXISTS "authors_update_staff"   ON authors;
DROP POLICY IF EXISTS "authors_delete_admin"   ON authors;

CREATE POLICY "authors_select_all"    ON authors FOR SELECT TO authenticated USING (true);
CREATE POLICY "authors_insert_staff"  ON authors FOR INSERT WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));
CREATE POLICY "authors_update_staff"  ON authors FOR UPDATE USING ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));
CREATE POLICY "authors_delete_admin"  ON authors FOR DELETE USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');


-- ── 2.4 categories ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS categories (
  id          SERIAL      PRIMARY KEY,
  name        TEXT        NOT NULL UNIQUE,
  description TEXT        NOT NULL DEFAULT '',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "cats_select_all"    ON categories;
DROP POLICY IF EXISTS "cats_insert_staff"  ON categories;
DROP POLICY IF EXISTS "cats_update_staff"  ON categories;
DROP POLICY IF EXISTS "cats_delete_admin"  ON categories;

CREATE POLICY "cats_select_all"    ON categories FOR SELECT TO authenticated USING (true);
CREATE POLICY "cats_insert_staff"  ON categories FOR INSERT WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));
CREATE POLICY "cats_update_staff"  ON categories FOR UPDATE USING ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));
CREATE POLICY "cats_delete_admin"  ON categories FOR DELETE USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');


-- ── 2.5 books ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS books (
  id               SERIAL      PRIMARY KEY,
  title            TEXT        NOT NULL,
  isbn             TEXT        UNIQUE,
  publication_year INTEGER,
  description      TEXT        NOT NULL DEFAULT '',
  author_id        INTEGER     REFERENCES authors(id)     ON DELETE SET NULL,
  category_id      INTEGER     REFERENCES categories(id)  ON DELETE SET NULL,
  total_copies     INTEGER     NOT NULL DEFAULT 1 CHECK (total_copies >= 0),
  available_copies INTEGER     NOT NULL DEFAULT 1 CHECK (available_copies >= 0),
  shelf_number     TEXT        NOT NULL DEFAULT '',   -- e.g. "B3", "A1"
  section          TEXT        NOT NULL DEFAULT '',   -- e.g. "Science & Technology"
  cover_color      TEXT        NOT NULL DEFAULT '#3b82f6',
  cover_text       TEXT        NOT NULL DEFAULT '',
  rating           SMALLINT    CHECK (rating BETWEEN 1 AND 5),
  pages            INTEGER,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE books ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "books_select_all"    ON books;
DROP POLICY IF EXISTS "books_insert_staff"  ON books;
DROP POLICY IF EXISTS "books_update_staff"  ON books;
DROP POLICY IF EXISTS "books_delete_admin"  ON books;

-- Guests can browse catalog (anon key read access)
CREATE POLICY "books_select_all"    ON books FOR SELECT USING (true);
CREATE POLICY "books_insert_staff"  ON books FOR INSERT WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));
CREATE POLICY "books_update_staff"  ON books FOR UPDATE USING ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));
CREATE POLICY "books_delete_admin"  ON books FOR DELETE USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');


-- ── 2.6 borrow_records ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS borrow_records (
  id             UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID          NOT NULL REFERENCES profiles(id)  ON DELETE CASCADE,
  book_id        INTEGER       NOT NULL REFERENCES books(id)     ON DELETE CASCADE,
  borrow_date    DATE          NOT NULL DEFAULT CURRENT_DATE,
  due_date       DATE          NOT NULL,
  return_date    DATE,
  status         borrow_status NOT NULL DEFAULT 'borrowed',
  created_at     TIMESTAMPTZ   NOT NULL DEFAULT now(),
  updated_at     TIMESTAMPTZ   NOT NULL DEFAULT now()
);

ALTER TABLE borrow_records ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "borrow_select_own"    ON borrow_records;
DROP POLICY IF EXISTS "borrow_select_staff"  ON borrow_records;
DROP POLICY IF EXISTS "borrow_insert_staff"  ON borrow_records;
DROP POLICY IF EXISTS "borrow_update_staff"  ON borrow_records;

CREATE POLICY "borrow_select_own"
  ON borrow_records FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "borrow_select_staff"
  ON borrow_records FOR SELECT
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));

CREATE POLICY "borrow_insert_staff"
  ON borrow_records FOR INSERT
  WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));

CREATE POLICY "borrow_update_staff"
  ON borrow_records FOR UPDATE
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));


-- ── 2.7 fines ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS fines (
  id               UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  borrow_record_id UUID        NOT NULL REFERENCES borrow_records(id) ON DELETE CASCADE,
  user_id          UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  amount           NUMERIC(8,2) NOT NULL DEFAULT 0 CHECK (amount >= 0),
  status           fine_status NOT NULL DEFAULT 'unpaid',
  issued_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  paid_at          TIMESTAMPTZ
);

ALTER TABLE fines ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "fines_select_own"    ON fines;
DROP POLICY IF EXISTS "fines_select_staff"  ON fines;
DROP POLICY IF EXISTS "fines_insert_staff"  ON fines;
DROP POLICY IF EXISTS "fines_update_staff"  ON fines;

CREATE POLICY "fines_select_own"
  ON fines FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "fines_select_staff"
  ON fines FOR SELECT
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));

CREATE POLICY "fines_insert_staff"
  ON fines FOR INSERT
  WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));

CREATE POLICY "fines_update_staff"
  ON fines FOR UPDATE
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));


-- ── 2.8 reservations ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS reservations (
  id             UUID               PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID               NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  book_id        INTEGER            NOT NULL REFERENCES books(id)    ON DELETE CASCADE,
  reserved_date  DATE               NOT NULL DEFAULT CURRENT_DATE,
  expiry_date    DATE               NOT NULL,
  queue_position INTEGER            NOT NULL DEFAULT 1,
  status         reservation_status NOT NULL DEFAULT 'pending',
  created_at     TIMESTAMPTZ        NOT NULL DEFAULT now()
);

ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "res_select_own"    ON reservations;
DROP POLICY IF EXISTS "res_select_staff"  ON reservations;
DROP POLICY IF EXISTS "res_insert_auth"   ON reservations;
DROP POLICY IF EXISTS "res_update_staff"  ON reservations;
DROP POLICY IF EXISTS "res_delete_own"    ON reservations;

CREATE POLICY "res_select_own"
  ON reservations FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "res_select_staff"
  ON reservations FOR SELECT
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));

CREATE POLICY "res_insert_auth"
  ON reservations FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "res_update_staff"
  ON reservations FOR UPDATE
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin','staff'));

CREATE POLICY "res_delete_own"
  ON reservations FOR DELETE USING (auth.uid() = user_id);


-- ══════════════════════════════════════════════════════════════
-- SECTION 3 — TRIGGERS
-- ══════════════════════════════════════════════════════════════

-- ── 3.1 Auto-create profile on signup ────────────────────────
-- Runs with SECURITY DEFINER + explicit search_path so it always
-- finds public.profiles even when fired from the auth schema context.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    NEW.id,
    -- NULLIF converts '' → NULL so COALESCE's fallback is used
    -- when a user is created via the Dashboard with no metadata.
    COALESCE(NULLIF(NEW.raw_user_meta_data->>'full_name', ''), 'New User'),
    'student'   -- all sign-ups default to student; admins promote via SQL
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- ── 3.2 Update available_copies on borrow/return ─────────────
CREATE OR REPLACE FUNCTION update_book_copies()
RETURNS TRIGGER AS $$
BEGIN
  -- New borrow: decrement
  IF TG_OP = 'INSERT' AND NEW.status = 'borrowed' THEN
    UPDATE books SET available_copies = available_copies - 1
    WHERE id = NEW.book_id AND available_copies > 0;

  -- Status changed to returned: increment
  ELSIF TG_OP = 'UPDATE'
    AND OLD.status IN ('borrowed','overdue')
    AND NEW.status = 'returned' THEN
    UPDATE books SET available_copies = available_copies + 1
    WHERE id = NEW.book_id AND available_copies < total_copies;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_borrow_change ON borrow_records;
CREATE TRIGGER on_borrow_change
  AFTER INSERT OR UPDATE ON borrow_records
  FOR EACH ROW EXECUTE FUNCTION update_book_copies();


-- ── 3.3 Update timestamps automatically ──────────────────────
CREATE OR REPLACE FUNCTION touch_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS profiles_updated_at      ON profiles;
DROP TRIGGER IF EXISTS books_updated_at         ON books;
DROP TRIGGER IF EXISTS borrow_records_updated_at ON borrow_records;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TRIGGER books_updated_at
  BEFORE UPDATE ON books
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TRIGGER borrow_records_updated_at
  BEFORE UPDATE ON borrow_records
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();


-- ══════════════════════════════════════════════════════════════
-- SECTION 4 — SEED DATA (Authors, Categories, Books)
-- ══════════════════════════════════════════════════════════════

-- Authors
INSERT INTO authors (name, bio) VALUES
  ('John Doe',           'Programming educator with 15 years of experience.'),
  ('Jane Smith',         'Historian and author specializing in world civilizations.'),
  ('Dr. Alan Turing',   'Mathematician and computer science pioneer.'),
  ('Maria Gonzalez',    'Award-winning literary critic and educator.'),
  ('Prof. Neil Chang',  'Theoretical physicist at Westview University.'),
  ('Thomas Lee',         'Software engineer and algorithm researcher.'),
  ('Dr. Sarah Kim',     'Biochemist and chemistry professor.'),
  ('Dr. Plato Jr.',     'Philosophy professor and author.'),
  ('Maya Green',         'Environmental scientist and ecology researcher.'),
  ('Prof. Adam Wells',  'Economist and policy advisor.'),
  ('Dr. Claire Bones',  'Human biologist and anatomy professor.'),
  ('Emily Parks',        'Award-winning novelist and writing coach.'),
  ('Prof. James Atlas',  'Geography professor and cartographer.'),
  ('Dr. Ava Robotica',  'AI researcher and machine learning expert.'),
  ('Dr. Sigmund Park',  'Clinical psychologist and behavioral researcher.'),
  ('Mozart Jr.',         'Composer and music theory professor.'),
  ('Prof. Elaine Voter','Political scientist and governance advisor.'),
  ('Dr. Random Chance', 'Statistician and probability theorist.')
ON CONFLICT DO NOTHING;

-- Categories
INSERT INTO categories (name, description) VALUES
  ('Computer Science',    'Programming, algorithms, and software engineering.'),
  ('History',             'World and regional historical studies.'),
  ('Mathematics',         'Pure and applied mathematics.'),
  ('Literature',          'Literary works, analysis, and creative writing.'),
  ('Physics',             'Classical mechanics, quantum physics, and cosmology.'),
  ('Chemistry',           'Organic, inorganic, and biochemistry.'),
  ('Philosophy',          'Ethics, logic, and philosophical traditions.'),
  ('Science',             'General and interdisciplinary sciences.'),
  ('Economics',           'Micro and macroeconomics, finance.'),
  ('Biology',             'Life sciences, anatomy, and ecology.'),
  ('Geography',           'Physical and human geography.'),
  ('Psychology',          'Human behavior and mental health.'),
  ('Arts',                'Visual arts, music, and performance.'),
  ('Political Science',   'Government, democracy, and international relations.')
ON CONFLICT (name) DO NOTHING;

-- Books (seed from mock-data.ts)
INSERT INTO books (title, isbn, publication_year, description, author_id, category_id, total_copies, available_copies, shelf_number, section, cover_color, cover_text, rating, pages)
SELECT
  b.title, b.isbn, b.year, b.description, a.id, c.id,
  b.total, b.avail, b.shelf, b.section, b.color, b.cover, b.rating, b.pages
FROM (
  VALUES
    ('Introduction to Programming',    '978-1234567890', 2022, 'A comprehensive guide to programming fundamentals covering variables, loops, functions, and object-oriented concepts. Perfect for beginners.', 'John Doe',           'Computer Science',   5, 3, 'B3', 'Science & Technology', '#3b82f6', 'IP',  4, 450),
    ('World History Essentials',       '978-0987654321', 2020, 'An essential overview of world history from ancient civilizations to modern times.', 'Jane Smith',         'History',            3, 1, 'A1', 'Humanities',           '#dc2626', 'WH',  5, 620),
    ('Advanced Mathematics',           '978-1122334455', 2021, 'Covers advanced topics in calculus, linear algebra, and differential equations.', 'Dr. Alan Turing',   'Mathematics',        4, 0, 'C2', 'Science & Technology', '#7c3aed', 'AM',  4, 580),
    ('The Art of Literature',          '978-2233445566', 2019, 'A deep exploration of literary analysis covering major works from Shakespeare to modern authors.', 'Maria Gonzalez',    'Literature',         6, 4, 'A3', 'Arts & Literature',    '#059669', 'AL',  5, 390),
    ('Physics: The Universe Explained','978-3344556677', 2023, 'From quantum mechanics to relativity, covering the fundamental laws of the universe.', 'Prof. Neil Chang',  'Physics',            3, 2, 'C1', 'Science & Technology', '#0891b2', 'PH',  5, 510),
    ('Data Structures & Algorithms',   '978-4455667788', 2021, 'Complete guide to data structures including arrays, trees, graphs, and algorithms.', 'Thomas Lee',         'Computer Science',   7, 2, 'B4', 'Science & Technology', '#1d4ed8', 'DS',  5, 670),
    ('Chemistry: Molecular World',     '978-5566778899', 2020, 'Explores the molecular world from atomic structure to organic chemistry and biochemistry.', 'Dr. Sarah Kim',     'Chemistry',          4, 3, 'C3', 'Science & Technology', '#d97706', 'CH',  4, 480),
    ('Philosophy for the Modern Mind', '978-6677889900', 2018, 'An introduction to great philosophical traditions — Socratic method, existentialism, ethics.', 'Dr. Plato Jr.',     'Philosophy',         3, 3, 'D1', 'Humanities',           '#4f46e5', 'PH',  4, 360),
    ('Ecology & Environmental Science','978-7788990011', 2022, 'Covers ecosystems, biodiversity, climate change, and sustainable environmental practices.', 'Maya Green',         'Science',            5, 4, 'C4', 'Science & Technology', '#16a34a', 'EC',  4, 420),
    ('Economics 101',                  '978-8899001122', 2021, 'A complete introduction to microeconomics and macroeconomics, market forces, fiscal policy.', 'Prof. Adam Wells',  'Economics',          4, 1, 'E2', 'Social Sciences',      '#ca8a04', 'EC',  3, 530),
    ('Human Biology',                  '978-9900112233', 2023, 'Comprehensive study of human anatomy, physiology, genetics, and the body''s major organ systems.', 'Dr. Claire Bones',  'Biology',            6, 5, 'C5', 'Science & Technology', '#e11d48', 'HB',  5, 700),
    ('Creative Writing Masterclass',   '978-0011223344', 2020, 'Learn the craft of storytelling, character development, dialogue, and narrative structure.', 'Emily Parks',        'Literature',         3, 2, 'A4', 'Arts & Literature',    '#db2777', 'CW',  4, 310),
    ('Geography of Our World',         '978-1122000033', 2019, 'Explores physical and human geography including landforms, climate zones, and populations.', 'Prof. James Atlas',  'Geography',          4, 2, 'A2', 'Humanities',           '#0369a1', 'GG',  3, 490),
    ('Artificial Intelligence Basics', '978-2233000044', 2024, 'Entry-level introduction to AI concepts including machine learning, neural networks, and NLP.', 'Dr. Ava Robotica',  'Computer Science',   5, 0, 'B5', 'Science & Technology', '#6d28d9', 'AI',  5, 420),
    ('Psychology and Human Behavior',  '978-3344000055', 2022, 'Foundational psychology covering perception, cognition, emotion, development, and social behavior.', 'Dr. Sigmund Park',  'Psychology',         5, 3, 'D2', 'Social Sciences',      '#0f766e', 'PS',  4, 560),
    ('Music Theory & Composition',     '978-4455000066', 2021, 'A guide to music theory, composition techniques, harmony, and arranging.', 'Mozart Jr.',         'Arts',               2, 2, 'F1', 'Arts & Literature',    '#b45309', 'MT',  4, 340),
    ('Political Science Today',        '978-5566000077', 2023, 'Examines political systems, theories of governance, and the role of citizens in modern democracies.', 'Prof. Elaine Voter','Political Science',  3, 2, 'E1', 'Social Sciences',      '#1e3a8a', 'PS',  3, 520),
    ('Statistics & Probability',       '978-6677000088', 2020, 'Covers descriptive and inferential statistics, probability theory, and data analysis.', 'Dr. Random Chance', 'Mathematics',        4, 1, 'C6', 'Science & Technology', '#9333ea', 'SP',  4, 470)
) AS b(title, isbn, year, description, author_name, category_name, total, avail, shelf, section, color, cover, rating, pages)
JOIN authors    a ON a.name = b.author_name
JOIN categories c ON c.name = b.category_name
ON CONFLICT (isbn) DO NOTHING;


-- ══════════════════════════════════════════════════════════════
-- SECTION 5 — ADMIN ACCOUNT SETUP
-- ══════════════════════════════════════════════════════════════
--
-- Step 1: Go to Supabase Dashboard → Authentication → Users
-- Step 2: Click "Add user" → "Create new user"
--         Email:    admin@school.edu
--         Password: Admin@1234
--         Click "Create User"
--
-- Step 3: Run ONLY the SQL below (in a new query) AFTER creating the user:
--
--   UPDATE profiles
--   SET role = 'admin', full_name = 'System Administrator'
--   WHERE id = (
--     SELECT id FROM auth.users WHERE email = 'admin@school.edu'
--   );
--
-- Step 4: To promote a staff member (run per person):
--
--   UPDATE profiles
--   SET role = 'staff', full_name = 'Staff Member Name'
--   WHERE id = (
--     SELECT id FROM auth.users WHERE email = 'staff@school.edu'
--   );


-- ══════════════════════════════════════════════════════════════
-- SECTION 6 — VERIFY
-- ══════════════════════════════════════════════════════════════
-- After running, this should return 8 table names:
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
