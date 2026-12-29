import type { PropsWithChildren } from 'react'
import { LoaderCircle } from 'lucide-react'
import { Navigate, useLocation } from 'react-router'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/features/auth/context/use-auth'

export function RequireAuth({ children }: PropsWithChildren) {
  const { status, sessionError, retrySession } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return (
      <main className="flex min-h-svh items-center justify-center gap-3 text-muted-foreground">
        <LoaderCircle className="size-5 animate-spin" />
        <span>Vérification de la session…</span>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="flex min-h-svh items-center justify-center px-4">
        <section className="grid max-w-md gap-4 text-center" role="alert">
          <p>
            {sessionError ?? 'Impossible de vérifier la session.'}
          </p>
          <Button type="button" onClick={retrySession}>
            Réessayer
          </Button>
        </section>
      </main>
    )
  }

  if (status !== 'authenticated') {
    return <Navigate to="/connexion" replace state={{ from: location.pathname }} />
  }

  return children
}
