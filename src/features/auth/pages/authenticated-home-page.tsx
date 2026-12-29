import { useEffect, useState } from 'react'
import { BadgeCheck, BookOpenCheck, LoaderCircle, LogOut, RefreshCw } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { learningApi, getFrenchText, type BadgeSummary } from '@/features/learning/api/learning.api'
import { useAuth } from '@/features/auth/context/use-auth'

export function AuthenticatedHomePage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [badges, setBadges] = useState<BadgeSummary[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [retryCount, setRetryCount] = useState(0)

  function signOutToCatalogue() {
    navigate("/", { replace: true })
    signOut()
  }

  useEffect(() => {
    let active = true

    learningApi
      .listBadges()
      .then((result) => {
        if (active) setBadges(result)
      })
      .catch((requestError: unknown) => {
        if (!active) return
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Impossible de charger les badges.',
        )
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [retryCount])

  return (
    <main className="min-h-svh bg-muted/30 px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <BookOpenCheck className="size-5" />
            </span>
            <div>
              <p className="font-semibold">Mpanazava</p>
              <p className="text-sm text-muted-foreground">Espace d’apprentissage</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Bonjour {user?.prenom ?? '!'}
            </span>
            <Button variant="outline" onClick={signOutToCatalogue}>
              <LogOut className="size-4" />
              <span className="hidden sm:inline">Se déconnecter</span>
            </Button>
          </div>
        </header>

        <section className="mb-8 max-w-2xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
            Ton espace
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Choisis ton prochain parcours
          </h1>
          <p className="mt-3 text-muted-foreground">
            Découvre les badges disponibles et les apprentissages qu’ils proposent.
          </p>
        </section>

        {isLoading ? (
          <div className="flex items-center gap-3 py-12 text-muted-foreground" role="status">
            <LoaderCircle className="size-5 animate-spin" />
            <span>Chargement des parcours…</span>
          </div>
        ) : error ? (
          <Card className="max-w-xl border-destructive/30">
            <CardHeader>
              <CardTitle>Les parcours n’ont pas pu être chargés</CardTitle>
              <CardDescription role="alert">{error}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => {
                  setIsLoading(true)
                  setError(null)
                  setRetryCount((count) => count + 1)
                }}
              >
                <RefreshCw className="size-4" />
                Réessayer
              </Button>
            </CardContent>
          </Card>
        ) : badges.length === 0 ? (
          <Card className="max-w-xl">
            <CardHeader>
              <CardTitle>Aucun parcours disponible pour le moment</CardTitle>
              <CardDescription>Reviens bientôt pour découvrir les prochains badges.</CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <section aria-label="Badges disponibles" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {badges.map((badge) => (
              <Link
                key={badge.id}
                to={`/badges/${badge.id}`}
                className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label={`Découvrir ${getFrenchText(badge.titleI18n) || badge.code}`}
              >
                <Card className="h-full border-white/80 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <CardHeader>
                    <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                      <BadgeCheck className="size-5" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {badge.code}
                    </p>
                    <CardTitle className="text-lg">
                      {getFrenchText(badge.titleI18n) || badge.code}
                    </CardTitle>
                    <CardDescription>
                      {getFrenchText(badge.descriptionI18n) || 'Un parcours pour apprendre et progresser.'}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </section>
        )}
      </div>
    </main>
  )
}
