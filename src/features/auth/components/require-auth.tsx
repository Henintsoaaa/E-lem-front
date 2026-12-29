import type { PropsWithChildren } from 'react'
import { LoaderCircle } from 'lucide-react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '@/features/auth/context/use-auth'

export function RequireAuth({ children }: PropsWithChildren) {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return (
      <main className="flex min-h-svh items-center justify-center gap-3 text-muted-foreground">
        <LoaderCircle className="size-5 animate-spin" />
        <span>Vérification de la session…</span>
      </main>
    )
  }

  if (status !== 'authenticated') {
    return <Navigate to="/connexion" replace state={{ from: location.pathname }} />
  }

  return children
}
