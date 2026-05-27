import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { getCurrentUser, loginUser, registerUser, updateProfile } from "../services/authservice";
import type { Profile } from "../types/domain";

interface LocalUser {
  id: string;
  email: string;
}

interface LocalSession {
  access_token: string;
  user: LocalUser;
}

interface AuthContextValue {
  user: LocalUser | null;
  session: LocalSession | null;
  profile: Profile | null;
  loading: boolean;
  sendVerificationEmail: (email: string) => Promise<void>;
  signInWithPassword: (email: string, password: string) => Promise<void>;
  signUpWithPassword: (email: string, password: string, name?: string, phone?: string) => Promise<void>;
  upsertProfile: (input: { name: string; phone: string }) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const sessionKey = "glow_auth_session";
const profileKey = "glow_auth_profile";
const tokenKey = "glow_auth_token";

const readJson = <T,>(key: string): T | null => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<LocalSession | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const storedSession = readJson<LocalSession>(sessionKey);
      const storedProfile = readJson<Profile>(profileKey);

      setSession(storedSession);
      setProfile(storedProfile);

      if (!localStorage.getItem(tokenKey)) {
        setLoading(false);
        return;
      }

      try {
        const userProfile = await getCurrentUser();
        const nextSession: LocalSession = {
          access_token: localStorage.getItem(tokenKey) ?? "",
          user: { id: userProfile.id, email: userProfile.email },
        };
        localStorage.setItem(sessionKey, JSON.stringify(nextSession));
        localStorage.setItem(profileKey, JSON.stringify(userProfile));
        setSession(nextSession);
        setProfile(userProfile);
      } catch {
        localStorage.removeItem(tokenKey);
        localStorage.removeItem(sessionKey);
        localStorage.removeItem(profileKey);
        setSession(null);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    void loadUser();
  }, []);

  const persistAuth = (token: string, userProfile: Profile) => {
    const user = { id: userProfile.id, email: userProfile.email };
    const nextSession = { access_token: token, user };
    localStorage.setItem(tokenKey, token);
    localStorage.setItem(sessionKey, JSON.stringify(nextSession));
    localStorage.setItem(profileKey, JSON.stringify(userProfile));
    setSession(nextSession);
    setProfile(userProfile);
    return nextSession;
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      session,
      profile,
      loading,
      sendVerificationEmail: async (email: string) => {
        throw new Error(`Email verification is not enabled yet for ${email}. Please use password signup.`);
      },
      signInWithPassword: async (email: string, password: string) => {
        const response = await loginUser({ email, password });
        persistAuth(response.token, response.user);
      },
      signUpWithPassword: async (email: string, password: string, name = "Customer", phone = "0000000000") => {
        const response = await registerUser({ email, password, name, phone });
        persistAuth(response.token, response.user);
      },
      upsertProfile: async ({ name, phone }) => {
        if (!session) {
          throw new Error("Please sign in first.");
        }
        const nextProfile = await updateProfile({ name: name.trim(), phone: phone.trim() });
        localStorage.setItem(profileKey, JSON.stringify(nextProfile));
        setProfile(nextProfile);
      },
      signOut: async () => {
        localStorage.removeItem(tokenKey);
        localStorage.removeItem(sessionKey);
        localStorage.removeItem(profileKey);
        setSession(null);
        setProfile(null);
      },
    }),
    [loading, profile, session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
