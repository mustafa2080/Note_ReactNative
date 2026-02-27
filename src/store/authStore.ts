import { AuthError, Session, User } from '@supabase/supabase-js';
import { create } from 'zustand';
import { supabase } from '../utils/supabase';

interface AuthState {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  initialize: () => Promise<void>;
  signUp: (email: string, password: string, fullName?: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  isLoading: false,
  isInitialized: false,
  error: null,

  initialize: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      set({ session, user: session?.user ?? null, isInitialized: true });
      supabase.auth.onAuthStateChange((_event, session) => {
        set({ session, user: session?.user ?? null });
      });
    } catch {
      set({ isInitialized: true });
    }
  },

  signUp: async (email: string, password: string, fullName?: string) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName ?? '' } },
      });
      if (error) throw error;

      // If email confirmation is disabled in Supabase, session is returned immediately.
      // If not, auto sign-in so the user doesn't get stuck on a confirmation screen.
      if (data.session) {
        set({ session: data.session, user: data.user, isLoading: false });
      } else {
        // Attempt immediate sign-in (works when email confirmation is OFF in Supabase dashboard)
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
        set({ session: signInData.session, user: signInData.user, isLoading: false });
      }
    } catch (error) {
      const authError = error as AuthError;
      set({ isLoading: false, error: authError.message });
      throw error;
    }
  },

  signIn: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      set({ session: data.session, user: data.user, isLoading: false });
    } catch (error) {
      const authError = error as AuthError;
      set({ isLoading: false, error: authError.message });
      throw error;
    }
  },

  signOut: async () => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      set({ session: null, user: null, isLoading: false });
    } catch (error) {
      const authError = error as AuthError;
      set({ isLoading: false, error: authError.message });
    }
  },

  clearError: () => set({ error: null }),
}));
