import { supabase } from '@/integrations/supabase/client';

// Re-export for convenience
export { supabase };

// Database helpers
export const db = {
  // Profile helpers
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw new Error(`Failed to get profile: ${error.message}`);
    return data;
  },

  async updateProfile(userId: string, updates: any) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to update profile: ${error.message}`);
    return data;
  },

  // Class helpers
  async getMyClasses(userId: string, role: string) {
    if (role === 'student') {
      const { data, error } = await supabase
        .from('enrollments')
        .select(`
          class_id,
          classes (
            id,
            name,
            code,
            created_by
          )
        `)
        .eq('student_id', userId);
      
      if (error) throw new Error(`Failed to get student classes: ${error.message}`);
      return data?.map(e => e.classes) || [];
    } else if (role === 'teacher') {
      const { data, error } = await supabase
        .from('class_teachers')
        .select(`
          class_id,
          classes (
            id,
            name,
            code,
            created_by
          )
        `)
        .eq('teacher_id', userId);
      
      if (error) throw new Error(`Failed to get teacher classes: ${error.message}`);
      return data?.map(ct => ct.classes) || [];
    }
    
    return [];
  },

  // Team helpers
  async getTeamsByClass(classId: string) {
    const { data, error } = await supabase
      .from('teams')
      .select('*')
      .eq('class_id', classId);
    
    if (error) throw new Error(`Failed to get teams: ${error.message}`);
    return data || [];
  },

  async getMyTeams(userId: string) {
    const { data, error } = await supabase
      .from('team_members')
      .select(`
        team_id,
        teams (
          id,
          name,
          class_id,
          classes (
            name,
            code
          )
        )
      `)
      .eq('student_id', userId);
    
    if (error) throw new Error(`Failed to get my teams: ${error.message}`);
    return data || [];
  },

  async createTeam(classId: string, name: string, createdBy: string) {
    const { data, error } = await supabase
      .from('teams')
      .insert({
        class_id: classId,
        name,
        created_by: createdBy
      })
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create team: ${error.message}`);
    return data;
  },

  // Team member helpers
  async getTeamMembers(teamId: string) {
    const { data, error } = await supabase
      .from('team_members')
      .select(`
        student_id,
        profiles (
          full_name
        )
      `)
      .eq('team_id', teamId);
    
    if (error) throw new Error(`Failed to get team members: ${error.message}`);
    return data || [];
  },

  async addTeamMember(teamId: string, studentId: string) {
    const { data, error } = await supabase
      .from('team_members')
      .insert({
        team_id: teamId,
        student_id: studentId
      })
      .select()
      .single();
    
    if (error) throw new Error(`Failed to add team member: ${error.message}`);
    return data;
  },

  // Audit logging
  async logAudit(actorId: string, action: string, targetTable: string, targetId: string, details: any) {
    await supabase
      .from('audit_logs')
      .insert({
        actor_id: actorId,
        action,
        target_table: targetTable,
        target_id: targetId,
        details: JSON.stringify(details)
      });
  }
};

// Auth helpers
export const auth = {
  async signInWithEmail(email: string, password: string) {
    if (!email.endsWith('@srmist.edu.in')) {
      throw new Error('Only SRMIST email addresses are allowed');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
    return data;
  },

  async signUpWithEmail(email: string, password: string, fullName: string, role: 'student' | 'teacher' = 'student') {
    if (!email.endsWith('@srmist.edu.in')) {
      throw new Error('Only SRMIST email addresses are allowed');
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: {
          full_name: fullName,
          role
        }
      }
    });

    if (error) throw error;
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async resendConfirmation(email: string) {
    if (!email.endsWith('@srmist.edu.in')) {
      throw new Error('Only SRMIST email addresses are allowed');
    }

    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`
      }
    });

    if (error) throw error;
  },

  async resetPassword(email: string) {
    if (!email.endsWith('@srmist.edu.in')) {
      throw new Error('Only SRMIST email addresses are allowed');
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset`
    });

    if (error) throw error;
  },

  async updatePassword(newPassword: string) {
    const { error } = await supabase.auth.updateUser({
      password: newPassword
    });

    if (error) throw error;
  }
};

// File upload helpers
export const storage = {
  async uploadTeamFile(teamId: string, file: File) {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `team_${teamId}/${fileName}`;

    const { data, error } = await supabase.storage
      .from('Submissions')
      .upload(filePath, file);

    if (error) throw new Error(`Failed to upload file: ${error.message}`);
    
    // Get public URL
    const { data: urlData } = supabase.storage
      .from('Submissions')
      .getPublicUrl(filePath);

    return {
      path: filePath,
      url: urlData.publicUrl
    };
  },

  async getSignedUrl(path: string) {
    const { data, error } = await supabase.storage
      .from('Submissions')
      .createSignedUrl(path, 3600); // 1 hour expiry

    if (error) throw new Error(`Failed to get signed URL: ${error.message}`);
    return data.signedUrl;
  }
};