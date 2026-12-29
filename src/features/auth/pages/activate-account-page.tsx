import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { CircleAlert, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FormAlert } from "@/features/auth/components/form-alert";
import { authApi } from "@/features/auth/api/auth.api";
import { useAuth } from "@/features/auth/context/use-auth";

type ActivationState = "idle" | "loading" | "error";

export function ActivateAccountPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setSession } = useAuth();
  const token = searchParams.get("token");
  const [state, setState] = useState<ActivationState>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function activate() {
    if (!token) return;
    setState("loading");
    setMessage(null);
    try {
      const result = await authApi.activate(token);
      setSession(result);
      navigate("/", { replace: true });
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Activation impossible.",
      );
      setState("error");
    }
  }

  return (
    <Card className="rounded-2xl border-white/80 shadow-xl shadow-[#2A255E]/8">
      <CardHeader>
        <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {state === "error" ? (
            <CircleAlert className="size-6" />
          ) : (
            <MailCheck className="size-6" />
          )}
        </div>
        <CardTitle className="text-2xl">Activer mon compte</CardTitle>
        <CardDescription>
          Active ton compte pour accéder à la plateforme.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {!token && (
          <FormAlert message="Le lien ne contient pas de jeton. Ouvre le lien complet reçu par email." />
        )}
        {message && (
          <FormAlert
            message={message}
            variant={state === "error" ? "destructive" : "default"}
          />
        )}
        <Button
          className="w-full"
          onClick={activate}
          disabled={!token || state === "loading"}
        >
          {state === "loading" ? "Activation…" : "Activer mon compte"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          <Link
            to="/connexion"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Retour à la connexion
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
