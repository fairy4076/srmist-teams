-- Update user roles for Neon Pop theme launch
-- Make Fairy Bharwani (fb4502@srmist.edu.in) an admin
-- Promote Stuti Mahato (sm3087@srmist.edu.in) to teacher

-- Note: Based on the query results, fairybharwani14@gmail.com user doesn't exist
-- The user "Fairy Bharwani" is using email fb4502@srmist.edu.in instead

-- Make Fairy Bharwani admin
UPDATE public.profiles 
SET role = 'admin' 
WHERE id = '3deabad9-162b-4acf-b091-17f466162a5b';

-- Promote Stuti Mahato to teacher  
UPDATE public.profiles 
SET role = 'teacher' 
WHERE id = '5cd8f07c-1a8b-448a-9364-b57d1b9b2c49';

-- Audit log entries
INSERT INTO public.audit_logs (actor_id, action, target_table, target_id, details)
VALUES 
  ('3deabad9-162b-4acf-b091-17f466162a5b', 'role_update', 'profiles', '3deabad9-162b-4acf-b091-17f466162a5b', 
   jsonb_build_object('new_role', 'admin', 'reason', 'Neon Pop theme launch - admin promotion')),
  ('3deabad9-162b-4acf-b091-17f466162a5b', 'role_update', 'profiles', '5cd8f07c-1a8b-448a-9364-b57d1b9b2c49', 
   jsonb_build_object('new_role', 'teacher', 'reason', 'Neon Pop theme launch - teacher promotion'));