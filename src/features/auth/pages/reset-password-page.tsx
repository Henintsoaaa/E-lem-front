import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FormAlert } from "@/features/auth/components/form-alert";
import { FormField } from "@/features/auth/components/form-field";
import { PasswordInput } from "@/features/auth/components/password-input";
import { authApi } from "@/features/auth/api/auth.api";
import { clearStoredToken } from "@/shared/lib/api-client";
import { resetPasswordSchema } from "@/features/auth/schemas/auth.schemas";

type ResetValues = z.infer<typeof resetPasswordSchema>;

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const form = useForm<ResetValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { motDePasse: "", confirmationMotDePasse: "" },
  });

  async function onSubmit(values: ResetValues) {
    if (!token) return;
    setSubmitError(null);
    try {
      const result = await authApi.resetPassword({
        token,
        motDePasse: values.motDePasse,
      });
      setSuccessMessage(result.message);
      // Le backend invalide les JWT émis avant le changement de mot de passe.
      clearStoredToken();
      form.reset();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Réinitialisation impossible.",
      );
    }
  }

  return (
    <Card className="rounded-2xl border-white/80 shadow-xl shadow-[#2A255E]/[0.08]">
      <CardHeader>
        <CardTitle className="text-2xl">
          Choisir un nouveau mot de passe
        </CardTitle>
        <CardDescription>Utilise au moins 8 caractères.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {!token && (
          <FormAlert message="Le lien de réinitialisation est incomplet. Demande un nouveau lien." />
        )}
        {submitError && <FormAlert message={submitError} />}
        {successMessage ? (
          <div className="grid gap-4">
            <FormAlert message={successMessage} variant="default" />
            <Button render={<Link to="/connexion" />} className="w-full">
              Se connecter
            </Button>{" "}
          </div>
        ) : (
          <form
            className="grid gap-5"
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
          >
            <FormField
              id="motDePasse"
              label="Nouveau mot de passe"
              error={form.formState.errors.motDePasse?.message}
            >
              <PasswordInput
                id="motDePasse"
                autoComplete="new-password"
                invalid={Boolean(form.formState.errors.motDePasse)}
                {...form.register("motDePasse")}
              />
            </FormField>
            <FormField
              id="confirmationMotDePasse"
              label="Confirmer le mot de passe"
              error={form.formState.errors.confirmationMotDePasse?.message}
            >
              <PasswordInput
                id="confirmationMotDePasse"
                autoComplete="new-password"
                invalid={Boolean(form.formState.errors.confirmationMotDePasse)}
                {...form.register("confirmationMotDePasse")}
              />
            </FormField>
            <Button
              type="submit"
              className="w-full"
              disabled={!token || form.formState.isSubmitting}
            >
              {form.formState.isSubmitting
                ? "Enregistrement…"
                : "Enregistrer le nouveau mot de passe"}
            </Button>
          </form>
        )}
      </CardContent>
      <CardFooter className="justify-center border-t px-6 py-4 text-sm">
        <Link
          to="/connexion"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Retour à la connexion
        </Link>
      </CardFooter>
    </Card>
  );
}
