"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

type UserProfile = {
  role: "student" | "staff" | "admin";
  full_name: string;
};

type AuthContextType = {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  signOut: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let supabase: ReturnType<typeof createClient> | null = null;

    async function loadUser() {
      try {
        supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          setUser(user);
          const { data } = await supabase
            .from("profiles")
            .select("role, full_name")
            .eq("id", user.id)
            .single();
          if (data) setProfile(data as UserProfile);
        }
      } catch {
        // Not signed in
      } finally {
        setLoading(false);
      }
    }

    loadUser();

    let unsubscribe: (() => void) | undefined;

    try {
      supabase = supabase ?? createClient();
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(async (_event, session) => {
        if (!supabase) return;
        if (session?.user) {
          setUser(session.user);
          const { data } = await supabase
            .from("profiles")
            .select("role, full_name")
            .eq("id", session.user.id)
            .single();
          if (data) setProfile(data as UserProfile);
        } else {
          setUser(null);
          setProfile(null);
        }
        setLoading(false);
      });
      unsubscribe = () => subscription.unsubscribe();
    } catch {
      // If Supabase env vars are missing, don't block rendering forever.
      setLoading(false);
    }

    return () => unsubscribe?.();
  }, []);

  async function signOut() {
    const supabase = createClient();
    // Best-effort Supabase sign-out (may fail if credentials are invalid)
    try {
      await supabase.auth.signOut();
    } catch { /* ignore */ }

    // "Scorched Earth" — manually purge all sb-* cookies
    if (typeof document !== "undefined") {
      document.cookie.split(";").forEach((c) => {
        const key = c.split("=")[0].trim();
        if (key.startsWith("sb-")) {
          document.cookie = `${key}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        }
      });
    }

    // Purge Supabase localStorage token
    if (typeof localStorage !== "undefined") {
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith("sb-")) localStorage.removeItem(key);
      });
    }

    setUser(null);
    setProfile(null);
  }

  return (
    <AuthContext.Provider value={{ user, profile, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
