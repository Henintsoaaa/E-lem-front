import type { RouteObject } from "react-router";
import { AuthLayout } from "@/features/auth/components/auth-layout";
import { ActivateAccountPage } from "@/features/auth/pages/activate-account-page";
import ForgotPasswordPage from "@/features/auth/pages/forgot-password-page";
import { LoginPage } from "@/features/auth/pages/login-page";
import { RegisterPage } from "@/features/auth/pages/register-page";
import { ResetPasswordPage } from "@/features/auth/pages/reset-password-page";

export const authRoutes: RouteObject[] = [
  {
    path: "/connexion",
    element: (
      <AuthLayout>
        <LoginPage />
      </AuthLayout>
    ),
  },
  {
    path: "/inscription",
    element: (
      <AuthLayout>
        <RegisterPage />
      </AuthLayout>
    ),
  },
  {
    path: "/activer",
    element: (
      <AuthLayout>
        <ActivateAccountPage />
      </AuthLayout>
    ),
  },
  {
    path: "/mot-de-passe-oublie",
    element: (
      <AuthLayout>
        <ForgotPasswordPage />
      </AuthLayout>
    ),
  },
  {
    path: "/reinitialiser",
    element: (
      <AuthLayout>
        <ResetPasswordPage />
      </AuthLayout>
    ),
  },
];
