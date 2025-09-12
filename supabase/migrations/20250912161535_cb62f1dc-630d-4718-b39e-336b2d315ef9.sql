-- Fix security issue: Improve RLS policies for teacher_invites table
-- Drop the existing overly broad policy
DROP POLICY IF EXISTS "admin manage invites" ON public.teacher_invites;

-- Create granular policies for better security

-- Only admins can view teacher invites (including email addresses)
CREATE POLICY "admin_read_teacher_invites" ON public.teacher_invites
FOR SELECT
USING (public.get_current_user_role() = 'admin');

-- Only admins can create teacher invites
CREATE POLICY "admin_create_teacher_invites" ON public.teacher_invites
FOR INSERT
WITH CHECK (public.get_current_user_role() = 'admin');

-- Only admins can update teacher invites (e.g., mark as used)
CREATE POLICY "admin_update_teacher_invites" ON public.teacher_invites
FOR UPDATE
USING (public.get_current_user_role() = 'admin')
WITH CHECK (public.get_current_user_role() = 'admin');

-- Only admins can delete teacher invites
CREATE POLICY "admin_delete_teacher_invites" ON public.teacher_invites
FOR DELETE
USING (public.get_current_user_role() = 'admin');