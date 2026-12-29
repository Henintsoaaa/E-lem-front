import { createBrowserRouter, Navigate } from "react-router";
import { authRoutes } from "@/features/auth/routes/auth.routes";
import { RequireAuth } from "@/features/auth/components/require-auth";
import { AuthenticatedHomePage } from "@/features/auth/pages/authenticated-home-page";
import { NotFoundPage } from "@/shared/pages/not-found-page";

export const router = createBrowserRouter([
  ...authRoutes,
  {
    path: "/",
    element: (
      <RequireAuth>
        <AuthenticatedHomePage />
      </RequireAuth>
    ),
  },
  {
    path: "/auth",
    element: <Navigate to="/connexion" replace />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
