import type { PropsWithChildren } from 'react'
import { BookOpenCheck, Sun } from 'lucide-react'
import { Link } from 'react-router'

export function AuthLayout({ children }: PropsWithChildren) {
  return (
    <main className="min-h-svh bg-background lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)]">
      <section className="relative hidden min-h-svh overflow-hidden bg-primary px-10 py-10 text-primary-foreground lg:flex lg:flex-col lg:justify-between xl:px-16 xl:py-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 size-[26rem] rounded-full border border-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 size-[22rem] rounded-full border border-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-28 size-[27rem] rounded-full bg-[#50B6B7]/20" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-24 right-16 size-24 rotate-12 rounded-[2rem] bg-[#FFDA00] shadow-xl shadow-black/10" />
        <div aria-hidden="true" className="pointer-events-none absolute right-24 top-[42%] size-10 rounded-full bg-[#EE8D7A]" />

        <Link
          to="/connexion"
          className="relative z-10 inline-flex w-fit items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFDA00] focus-visible:ring-offset-4 focus-visible:ring-offset-primary"
        >
          <span className="flex size-12 items-center justify-center rounded-2xl bg-[#FFDA00] text-primary shadow-lg shadow-black/10">
            <Sun className="size-6" />
          </span>
          <span className="text-lg font-semibold tracking-tight text-white">Mpanazava E-learning</span>
        </Link>

        <div className="relative z-10 max-w-lg space-y-6">
          <BookOpenCheck className="size-12 text-[#FFDA00]" />
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-white xl:text-5xl">
            Apprendre, progresser et faire grandir ses compétences.
          </h1>
          <p className="max-w-md text-base leading-7 text-white/75">
            Retrouve ton espace d’apprentissage et poursuis ton parcours à ton rythme.
          </p>
        </div>

        <p className="relative z-10 text-sm text-white/60">
          Mpanazava · Espace d’apprentissage
        </p>
      </section>

      <section data-auth-layout className="relative flex min-h-svh items-center justify-center overflow-hidden px-4 py-10 sm:px-8 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-[#FFDA00]/20 blur-3xl lg:hidden" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-20 size-64 rounded-full bg-[#50B6B7]/15 blur-3xl lg:hidden" />

        <div className="relative z-10 w-full max-w-[560px]">
          <div className="mb-8 flex items-center justify-center gap-3 font-semibold lg:hidden">
            <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
              <Sun className="size-6" />
            </span>
            <span>Mpanazava E-learning</span>
          </div>
          {children}
        </div>
      </section>
    </main>
  )
}
