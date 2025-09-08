
-- Promote fb4502@srmist.edu.in to admin
-- This updates the user's profile role to 'admin' if it exists,
-- or inserts a new profile row if it's missing.

WITH target AS (
  SELECT
    id,
    COALESCE(raw_user_meta_data->>'full_name', 'Admin User') AS full_name
  FROM auth.users
  WHERE email = 'fb4502@srmist.edu.in'
)

-- Update role if profile exists
UPDATE public.profiles p
SET role = 'admin'
FROM target t
WHERE p.id = t.id;

-- Insert profile if missing
INSERT INTO public.profiles (id, full_name, role)
SELECT t.id, t.full_name, 'admin'
FROM target t
WHERE NOT EXISTS (
  SELECT 1 FROM public.profiles p WHERE p.id = t.id
);
