import { LogOut, ShieldCheck, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/features/auth/context/use-auth'

export function AuthenticatedHomePage() {
  const { user, signOut } = useAuth()

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/30 px-4 py-10">
      <Card className="w-full max-w-lg border-white/80 shadow-xl shadow-[#2A255E]/[0.08]">
        <CardHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ShieldCheck className="size-6" />
          </div>
          <CardTitle className="text-2xl">Session active</CardTitle>
          <CardDescription>La connexion et la vérification de session fonctionnent.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5">
          <div className="flex items-center gap-3 rounded-lg border p-4">
            <UserRound className="size-5 text-muted-foreground" />
            <div className="min-w-0">
              <p className="font-medium">Bonjour {user?.prenom ?? '!'}</p>
              <p className="text-sm text-muted-foreground">Rôle : {user?.role ?? 'Non défini'}</p>
            </div>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            Cette page est temporaire. Elle sera remplacée par l’espace d’apprentissage après l’implémentation des autres fonctionnalités.
          </p>
          <Button variant="outline" onClick={signOut} className="w-full">
            <LogOut className="mr-2 size-4" />
            Se déconnecter
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
