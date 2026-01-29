'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { useAuthStore } from '@/stores/auth';

export function useAuth() {
  const router = useRouter();
  const { user, isLoading, error, setUser, setLoading, setError } = useAuthStore();
  const supabase = createClient();

  useEffect(() => {
    // Get initial session
    const getSession = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) {
        setError(error.message);
      } else {
        setUser(session?.user ?? null);
      }
    };

    getSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase, setUser, setError]);

  const signUp = async (email: string, password: string, displayName?: string) => {
    setLoading(true);
    setError(null);
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName,
        },
      },
    });

    if (error) {
      setError(error.message);
      return { error };
    }

    setUser(data.user);
    return { data };
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      return { error };
    }

    setUser(data.user);
    router.push('/dashboard');
    return { data };
  };

  const signOut = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      setError(error.message);
      return { error };
    }

    setUser(null);
    router.push('/');
    return { error: null };
  };

  return {
    user,
    isLoading,
    error,
    signUp,
    signIn,
    signOut,
    isAuthenticated: !!user,
  };
}
