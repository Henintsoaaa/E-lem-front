import { RouterProvider } from "react-router/dom";
import { AuthProvider } from "@/features/auth/context/auth-provider";
import { router } from "@/app/router";

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
