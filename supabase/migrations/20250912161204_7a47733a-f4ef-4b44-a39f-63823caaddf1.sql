-- Demote fb4502@srmist.edu.in from admin to student
UPDATE public.profiles 
SET role = 'student'
WHERE id = (
  SELECT id 
  FROM auth.users 
  WHERE email = 'fb4502@srmist.edu.in'
);