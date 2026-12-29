import { createBrowserRouter, Navigate } from "react-router";
import { authRoutes } from "@/features/auth/routes/auth.routes";
import { RequireAuth } from "@/features/auth/components/require-auth";
import { AuthenticatedHomePage } from "@/features/auth/pages/authenticated-home-page";
import { ActivityPage } from "@/features/learning/pages/activity-page";
import { BadgeDetailPage } from "@/features/learning/pages/badge-detail-page";
import { LearningModulePage } from "@/features/learning/pages/learning-module-page";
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
    path: "/badges/:badgeId",
    element: (
      <RequireAuth>
        <BadgeDetailPage />
      </RequireAuth>
    ),
  },
  {
    path: "/modules/:moduleId",
    element: (
      <RequireAuth>
        <LearningModulePage />
      </RequireAuth>
    ),
  },
  {
    path: "/activities/:activityId",
    element: (
      <RequireAuth>
        <ActivityPage />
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
