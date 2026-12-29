import { createContext } from "react";
import type {
  AuthSession,
  AuthUser,
  LoginPayload,
} from "@/features/auth/types/auth.types";

export type AuthStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated"
  | "error";

export type AuthContextValue = {
  user: AuthUser | null;
  status: AuthStatus;
  sessionError: string | null;
  signIn: (payload: LoginPayload) => Promise<void>;
  setSession: (session: AuthSession) => void;
  signOut: () => void;
  retrySession: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
