import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { authApi } from "@/features/auth/api/auth.api";
import { ApiError } from "@/shared/lib/api-client";
import type {
  AuthSession,
  AuthUser,
  LoginPayload,
} from "@/features/auth/types/auth.types";
import {
  clearStoredToken,
  getStoredToken,
  storeToken,
} from "@/shared/lib/api-client";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthContextValue = {
  user: AuthUser | null;
  status: AuthStatus;
  signIn: (payload: LoginPayload) => Promise<void>;
  setSession: (session: AuthSession) => void;
  signOut: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>(() =>
    getStoredToken() ? "loading" : "unauthenticated",
  );

  useEffect(() => {
    let active = true;

    if (!getStoredToken()) {
      setStatus("unauthenticated");
      return () => {
        active = false;
      };
    }

    authApi
      .me()
      .then((currentUser) => {
        if (!active) return;
        setUser(currentUser);
        setStatus("authenticated");
      })
      .catch((error: unknown) => {
        // Un jeton refusé (401) doit être effacé. En cas de panne réseau,
        // on conserve le jeton pour ne pas déconnecter à tort l'utilisateur.
        if (error instanceof ApiError && error.status === 401) {
          clearStoredToken();
        }
        if (!active) return;
        setUser(null);
        setStatus("unauthenticated");
      });

    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (payload: LoginPayload) => {
    const session = await authApi.login(payload);
    setSession(session);
  }, []);

  const setSession = useCallback((session: AuthSession) => {
    storeToken(session.token);
    setUser(session.utilisateur);
    setStatus("authenticated");
  }, []);

  const signOut = useCallback(() => {
    clearStoredToken();
    setUser(null);
    setStatus("unauthenticated");
  }, []);

  const value = useMemo(
    () => ({ user, status, signIn, setSession, signOut }),
    [user, status, signIn, setSession, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
