-- Enable RLS on team_submissions table
ALTER TABLE public.team_submissions ENABLE ROW LEVEL SECURITY;

-- Allow team members to view their team's submissions
CREATE POLICY "team_members_read_submissions" ON public.team_submissions
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.team_members tm
    WHERE tm.team_id = team_submissions.team_id
    AND tm.student_id = auth.uid()
  )
  OR
  -- Teachers can view submissions for their classes
  EXISTS (
    SELECT 1 FROM public.teams t
    JOIN public.class_teachers ct ON ct.class_id = t.class_id
    WHERE t.id = team_submissions.team_id
    AND ct.teacher_id = auth.uid()
  )
  OR
  -- Admins can view all submissions
  EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = auth.uid()
    AND p.role = 'admin'
  )
);

-- Allow team members to insert submissions for their team
CREATE POLICY "team_members_insert_submissions" ON public.team_submissions
FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.team_members tm
    WHERE tm.team_id = team_submissions.team_id
    AND tm.student_id = auth.uid()
  )
);

-- Allow team members to update their own submissions
CREATE POLICY "team_members_update_own_submissions" ON public.team_submissions
FOR UPDATE
USING (uploaded_by = auth.uid())
WITH CHECK (uploaded_by = auth.uid());

-- Allow team members to delete their own submissions
CREATE POLICY "team_members_delete_own_submissions" ON public.team_submissions
FOR DELETE
USING (uploaded_by = auth.uid());