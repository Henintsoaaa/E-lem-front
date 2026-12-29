import type { PropsWithChildren } from "react";
import { ArrowLeft, BookOpenCheck, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/context/use-auth";

type LearnerPageLayoutProps = PropsWithChildren<{
  backTo?: string;
  backLabel?: string;
}>;

export function LearnerPageLayout({
  children,
  backTo,
  backLabel,
}: LearnerPageLayoutProps) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  function signOutToCatalogue() {
    navigate("/", { replace: true });
    signOut();
  }

  return (
    <main className="min-h-svh bg-muted/30 px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <BookOpenCheck className="size-5" />
            </span>
            <span>
              <span className="block font-semibold">Mpanazava</span>
              <span className="block text-sm text-muted-foreground">Espace d’apprentissage</span>
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Bonjour {user?.prenom ?? "!"}
            </span>
            <Button variant="outline" onClick={signOutToCatalogue}>
              <LogOut className="size-4" />
              <span className="hidden sm:inline">Se déconnecter</span>
            </Button>
          </div>
        </header>

        {backTo && backLabel && (
          <Link
            to={backTo}
            className="mb-8 inline-flex items-center gap-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" />
            {backLabel}
          </Link>
        )}

        {children}
      </div>
    </main>
  );
}
