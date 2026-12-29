import { useState } from "react";
import { Link } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button, buttonVariants } from "@/components/ui/button";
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
import { PasswordInput } from "@/features/auth/components/password-input";
import { authApi } from "@/features/auth/api/auth.api";
import { registerSchema } from "@/features/auth/schemas/auth.schemas";
import type { MessageResponse } from "@/features/auth/types/auth.types";

type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      prenom: "",
      nom: "",
      dateNaissance: "",
      email: "",
      motDePasse: "",
      confirmationMotDePasse: "",
    },
  });

  async function onSubmit(values: RegisterValues) {
    setSubmitError(null);
    setSuccessMessage(null);
    try {
      const result: MessageResponse = await authApi.register({
        prenom: values.prenom.trim(),
        nom: values.nom.trim(),
        dateNaissance: values.dateNaissance,
        email: values.email.trim().toLowerCase(),
        motDePasse: values.motDePasse,
      });
      setSuccessMessage(result.message);
      form.reset();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Inscription impossible.",
      );
    }
  }

  if (successMessage) {
    return (
      <Card className="rounded-2xl border-white/80 shadow-xl shadow-[#2A255E]/8">
        <CardHeader>
          <CardTitle className="text-2xl">Compte créé</CardTitle>
          <CardDescription>
            Une dernière étape est nécessaire avant de te connecter.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <FormAlert message={successMessage} variant="default" />
          <p className="text-sm leading-6 text-muted-foreground">
            Consulte ta boîte e-mail et clique sur le bouton « Activer mon
            compte » pour finaliser ton inscription. Pense aussi à vérifier tes
            courriers indésirables.
          </p>
          <Link
            to="/connexion"
            className={buttonVariants({ className: "w-full" })}
          >
            Aller à la connexion
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl border-white/80 shadow-xl shadow-[#2A255E]/8">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl">Créer un compte</CardTitle>
        <CardDescription>
          Renseigne tes informations pour commencer ton parcours.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-4"
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
        >
          {submitError && <FormAlert message={submitError} />}

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              id="prenom"
              label="Prénom"
              error={form.formState.errors.prenom?.message}
            >
              <Input
                id="prenom"
                autoComplete="given-name"
                aria-invalid={Boolean(form.formState.errors.prenom)}
                {...form.register("prenom")}
              />
            </FormField>
            <FormField
              id="nom"
              label="Nom"
              error={form.formState.errors.nom?.message}
            >
              <Input
                id="nom"
                autoComplete="family-name"
                aria-invalid={Boolean(form.formState.errors.nom)}
                {...form.register("nom")}
              />
            </FormField>
          </div>

          <FormField
            id="dateNaissance"
            label="Date de naissance"
            error={form.formState.errors.dateNaissance?.message}
          >
            <Input
              id="dateNaissance"
              type="date"
              autoComplete="bday"
              max={(() => {
                const today = new Date();
                const year = today.getFullYear();
                const month = String(today.getMonth() + 1).padStart(2, "0");
                const day = String(today.getDate()).padStart(2, "0");
                return `${year}-${month}-${day}`;
              })()}
              aria-invalid={Boolean(form.formState.errors.dateNaissance)}
              {...form.register("dateNaissance")}
            />
          </FormField>

          <FormField
            id="email"
            label="Adresse email"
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

          <FormField
            id="motDePasse"
            label="Mot de passe"
            hint="8 à 128 caractères."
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
            className="mt-1 w-full"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting
              ? "Création du compte…"
              : "Créer mon compte"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center border-t px-6 py-4 text-sm text-muted-foreground">
        Tu as déjà un compte ?{" "}
        <Link
          to="/connexion"
          className="ml-1 font-medium text-primary underline-offset-4 hover:underline"
        >
          Se connecter
        </Link>
      </CardFooter>
    </Card>
  );
}
