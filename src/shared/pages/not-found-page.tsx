import { Link } from 'react-router'
import { buttonVariants } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Erreur 404</p>
      <h1 className="text-3xl font-bold tracking-tight">Page introuvable</h1>
      <p className="max-w-md text-muted-foreground">La page demandée n’existe pas ou a été déplacée.</p>
      <Link to="/connexion" className={buttonVariants()}>Retour à la connexion</Link>
    </main>
  )
}
