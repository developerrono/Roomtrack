import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from './supabase';
import { Session, User } from '@supabase/supabase-js';

// Define the two main roles
export type UserRole = 'landlord' | 'tenant' | null;

interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  role: UserRole;
  // Temporary function to mock role selection after login
  setMockRole: (role: UserRole) => void; 
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<UserRole>(null); // To be fetched from DB

  // **Initial Supabase session check**
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
      // NOTE: Real app would fetch the role from a public user_profiles table here.
      // For now, we'll wait for a manual mock selection or hardcode for testing.
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      listener?.subscription.unsubscribe();
    };
  }, []);

  // Temporary function to mock role for scaffolding
  const setMockRole = (newRole: UserRole) => {
    setRole(newRole);
    // In a real app, this would be determined by a database lookup
  };

  return (
    <AuthContext.Provider value={{ session, user, loading, role, setMockRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};