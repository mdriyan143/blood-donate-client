"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { api, clearToken, errorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type { User } from "@/lib/types";

interface SessionValue {
  /** null once we know nobody is signed in. */
  user: User | null;
  loading: boolean;
  /** Set when the session could not be checked; not the same as signed out. */
  error: string | null;
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
}

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const { data: session, isPending, error: sessionError, refetch } = authClient.useSession();
  const userId = session?.user.id;
  const [profile, setProfile] = useState<{ id: string; user?: User; error?: string }>();
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!userId) return;
    let active = true;
    api<User>("/users/me", { auth: true })
      .then((user) => active && setProfile({ id: userId, user }))
      .catch((e) => active && setProfile({ id: userId, error: errorMessage(e) }));
    return () => {
      active = false;
    };
  }, [userId, version]);

  const refresh = useCallback(async () => {
    await refetch();
    setVersion((v) => v + 1);
  }, [refetch]);

  const signOut = useCallback(async () => {
    await authClient.signOut();
    clearToken();
    setProfile(undefined);
  }, []);

  const value = useMemo<SessionValue>(() => {
    const current = userId && profile?.id === userId ? profile : undefined;
    return {
      user: current?.user ?? null,
      loading: isPending || Boolean(userId && !current),
      error: current?.error ?? (!session && sessionError ? "We could not check your session." : null),
      refresh,
      signOut,
    };
  }, [userId, profile, isPending, session, sessionError, refresh, signOut]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) throw new Error("useSession must be used inside SessionProvider");
  return value;
}
