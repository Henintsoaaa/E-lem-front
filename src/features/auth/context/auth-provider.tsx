import {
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
import {
  AuthContext,
  SIGN_OUT_REDIRECT_KEY,
  type AuthStatus,
} from "./auth-context";

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [status, setStatus] = useState<AuthStatus>(() =>
    getStoredToken() ? "loading" : "unauthenticated",
  );

  useEffect(() => {
    let active = true;

    if (!getStoredToken()) {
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
        if (!active) return;

        // Un jeton refusé (401) doit être effacé. En cas de panne réseau,
        // on conserve le jeton pour ne pas déconnecter à tort l'utilisateur.
        if (error instanceof ApiError && error.status === 401) {
          clearStoredToken();
          setUser(null);
          setSessionError(null);
          setStatus("unauthenticated");
          return;
        }
        setUser(null);
        setSessionError(
          error instanceof Error
            ? error.message
            : "Impossible de vérifier la session.",
        );
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [retryCount]);

  const setSession = useCallback((session: AuthSession) => {
    storeToken(session.token);
    setUser(session.utilisateur);
    setSessionError(null);
    setStatus("authenticated");
  }, []);

  const signIn = useCallback(
    async (payload: LoginPayload) => {
      const session = await authApi.login(payload);
      setSession(session);
    },
    [setSession],
  );

  const signOut = useCallback(() => {
    sessionStorage.setItem(SIGN_OUT_REDIRECT_KEY, "true");
    clearStoredToken();
    setUser(null);
    setSessionError(null);
    setStatus("unauthenticated");
  }, []);

  const retrySession = useCallback(() => {
    if (!getStoredToken()) {
      setUser(null);
      setSessionError(null);
      setStatus("unauthenticated");
      return;
    }

    setSessionError(null);
    setStatus("loading");
    setRetryCount((count) => count + 1);
  }, []);

  const value = useMemo(
    () => ({
      user,
      status,
      sessionError,
      signIn,
      setSession,
      signOut,
      retrySession,
    }),
    [user, status, sessionError, signIn, setSession, signOut, retrySession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
