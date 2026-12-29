import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { FormAlert } from '@/features/auth/components/form-alert'
import { FormField } from '@/features/auth/components/form-field'
import { PasswordInput } from '@/features/auth/components/password-input'
import { loginSchema } from '@/features/auth/schemas/auth.schemas'
import { SIGN_OUT_REDIRECT_KEY } from '@/features/auth/context/auth-context'
import { useAuth } from '@/features/auth/context/use-auth'

 type LoginValues = z.infer<typeof loginSchema>

export function LoginPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', motDePasse: '' },
  })

  async function onSubmit(values: LoginValues) {
    setSubmitError(null)
    try {
      await signIn({
        email: values.email.trim().toLowerCase(),
        motDePasse: values.motDePasse,
      })
      const returnToCatalogue =
        sessionStorage.getItem(SIGN_OUT_REDIRECT_KEY) === 'true'
      sessionStorage.removeItem(SIGN_OUT_REDIRECT_KEY)
      const from = (location.state as { from?: string } | null)?.from
      navigate(returnToCatalogue ? '/' : from ?? '/', { replace: true })
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Connexion impossible.')
    }
  }

  return (
    <Card className="rounded-2xl border-white/80 shadow-xl shadow-[#2A255E]/[0.08]">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl">Content de te revoir</CardTitle>
        <CardDescription>Connecte-toi pour retrouver ton parcours d’apprentissage.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-5" onSubmit={form.handleSubmit(onSubmit)} noValidate>
          {submitError && <FormAlert message={submitError} />}

          <FormField id="email" label="Adresse email" error={form.formState.errors.email?.message}>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="nom@exemple.com"
              aria-invalid={Boolean(form.formState.errors.email)}
              {...form.register('email')}
            />
          </FormField>

          <FormField id="motDePasse" label="Mot de passe" error={form.formState.errors.motDePasse?.message}>
            <PasswordInput
              id="motDePasse"
              autoComplete="current-password"
              invalid={Boolean(form.formState.errors.motDePasse)}
              {...form.register('motDePasse')}
            />
          </FormField>

          <div className="-mt-2 flex justify-end">
            <Link to="/mot-de-passe-oublie" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
              Mot de passe oublié ?
            </Link>
          </div>

          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'Connexion…' : 'Se connecter'}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center border-t px-6 py-4 text-sm text-muted-foreground">
        Pas encore de compte ?{' '}
        <Link to="/inscription" className="ml-1 font-medium text-primary underline-offset-4 hover:underline">
          Créer un compte
        </Link>
      </CardFooter>
    </Card>
  )
}
