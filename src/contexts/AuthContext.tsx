import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, db, auth } from '@/lib/supabase';

interface Profile {
  id: string;
  full_name: string;
  role: 'student' | 'teacher' | 'admin';
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string, role?: 'student' | 'teacher') => Promise<void>;
  signOut: () => Promise<void>;
  resendEmail: (email: string) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  updatePassword: (newPassword: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        loadProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        // Use setTimeout to defer async work and prevent deadlock
        setTimeout(() => {
          loadProfile(session.user.id);
        }, 0);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadProfile = async (userId: string) => {
    try {
      const profileData = await db.getProfile(userId);
      setProfile(profileData as Profile);
    } catch (error) {
      console.error('Error loading profile:', error);
      // If profile doesn't exist, create one from user metadata
      if (user?.user_metadata) {
        try {
          const newProfile = {
            id: userId,
            full_name: user.user_metadata.full_name || 'Unknown User',
            role: user.user_metadata.role || 'student'
          };
          
          await supabase.from('profiles').insert(newProfile);
          setProfile(newProfile);
        } catch (createError) {
          console.error('Error creating profile:', createError);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    const { user: signedInUser } = await auth.signInWithEmail(email, password);
    if (signedInUser) {
      // Wait for profile to load before resolving
      await loadProfile(signedInUser.id);
    }
  };

  const signUp = async (email: string, password: string, fullName: string, role: 'student' | 'teacher' = 'student') => {
    await auth.signUpWithEmail(email, password, fullName, role);
  };

  const signOut = async () => {
    await auth.signOut();
    setProfile(null);
  };

  const resendEmail = async (email: string) => {
    await auth.resendConfirmation(email);
  };

  const sendPasswordReset = async (email: string) => {
    await auth.resetPassword(email);
  };

  const updatePassword = async (newPassword: string) => {
    await auth.updatePassword(newPassword);
  };

  const value = {
    user,
    session,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
    resendEmail,
    sendPasswordReset,
    updatePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function useRequireAuth(requiredRole?: 'student' | 'teacher' | 'admin') {
  const auth = useAuth();
  
  if (!auth.user) {
    throw new Error('Authentication required');
  }

  if (requiredRole && auth.profile?.role !== requiredRole && auth.profile?.role !== 'admin') {
    throw new Error(`Access denied. Required role: ${requiredRole}`);
  }

  return auth;
}