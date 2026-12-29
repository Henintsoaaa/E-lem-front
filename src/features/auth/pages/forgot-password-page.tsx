import { useState } from "react";
import { Link } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FormAlert } from "@/features/auth/components/form-alert";
import { FormField } from "@/features/auth/components/form-field";
import { authApi } from "@/features/auth/api/auth.api";
import { forgotPasswordSchema } from "@/features/auth/schemas/auth.schemas";

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: ForgotPasswordValues) {
    setSubmitError(null);
    setSuccessMessage(null);
    try {
      const result = await authApi.requestPasswordReset(
        values.email.trim().toLowerCase(),
      );
      setSuccessMessage(result.message);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Impossible d’envoyer le lien de réinitialisation.",
      );
    }
  }

  return (
    <Card className="rounded-2xl border-white/80 shadow-xl shadow-[#2A255E]/8">
      <CardHeader className="space-y-2">
        <div className="mb-1 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Mail className="size-5" aria-hidden="true" />
        </div>
        <CardTitle className="text-2xl">Mot de passe oublié ?</CardTitle>
        <CardDescription>
          Indique l’adresse e-mail associée à ton compte. Nous t’enverrons un
          e-mail contenant un bouton sécurisé pour choisir un nouveau mot de
          passe.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {successMessage ? (
          <div className="grid gap-4">
            <FormAlert message={successMessage} variant="default" />
            <p className="text-sm text-muted-foreground">
              Pense aussi à vérifier tes courriers indésirables.
            </p>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => setSuccessMessage(null)}
            >
              Utiliser une autre adresse
            </Button>
          </div>
        ) : (
          <form
            className="grid gap-5"
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
          >
            {submitError && <FormAlert message={submitError} />}
            <FormField
              id="email"
              label="Adresse e-mail"
              error={form.formState.errors.email?.message}
            >
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="nom@exemple.com"
                aria-invalid={Boolean(form.formState.errors.email)}
                {...form.register("email")}
              />
            </FormField>
            <Button
              type="submit"
              className="w-full gap-2"
              disabled={form.formState.isSubmitting}
            >
              <Mail aria-hidden="true" />
              {form.formState.isSubmitting
                ? "Envoi en cours…"
                : "Envoyer l’e-mail"}
            </Button>
          </form>
        )}
      </CardContent>
      <CardFooter className="justify-center border-t px-6 py-4 text-sm">
        <Link
          to="/connexion"
          className="inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Retour à la connexion
        </Link>
      </CardFooter>
    </Card>
  );
}
