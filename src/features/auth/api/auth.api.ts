import { apiRequest } from "@/shared/lib/api-client";
import type {
  AuthSession,
  AuthUser,
  LoginPayload,
  MessageResponse,
  RegisterPayload,
  ResetPasswordPayload,
} from "@/features/auth/types/auth.types";

export const authApi = {
  register(payload: RegisterPayload) {
    return apiRequest<MessageResponse>("/auth/register", {
      method: "POST",
      body: payload,
      authenticated: false,
    });
  },

  activate(token: string) {
    return apiRequest<AuthSession>("/auth/activate", {
      method: "POST",
      body: { token },
      authenticated: false,
    });
  },

  login(payload: LoginPayload) {
    return apiRequest<AuthSession>("/auth/login", {
      method: "POST",
      body: payload,
      authenticated: false,
    });
  },

  requestPasswordReset(email: string) {
    return apiRequest<MessageResponse>("/auth/request-password-reset", {
      method: "POST",
      body: { email },
      authenticated: false,
    });
  },

  resetPassword(payload: ResetPasswordPayload) {
    return apiRequest<MessageResponse>("/auth/reset-password", {
      method: "POST",
      body: payload,
      authenticated: false,
    });
  },

  me() {
    return apiRequest<AuthUser>("/auth/me", { method: "GET" });
  },
};
