import { useCallback, useState } from "react";
import { BadgeCheck, BookOpen, CheckCircle2, LoaderCircle } from "lucide-react";
import { Link, useParams } from "react-router";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/features/auth/context/use-auth";
import {
  getFrenchText,
  learningApi,
} from "@/features/learning/api/learning.api";
import { LearningRequestState } from "@/features/learning/components/learning-request-state";
import { LearnerPageLayout } from "@/features/learning/components/learner-page-layout";
import { useApiData } from "@/features/learning/hooks/use-api-data";

export function BadgeDetailPage() {
  const { badgeId = "" } = useParams();
  const { user } = useAuth();
  const load = useCallback(async () => {
    const [badge, enrollments] = await Promise.all([
      learningApi.badge(badgeId),
      learningApi.myEnrollments(),
    ]);
    const enrolled = enrollments.some(
      (enrollment) => enrollment.badge.id === badgeId,
    );
    const modules = enrolled
      ? await Promise.all(
          badge.modules.map(async (module) => ({
            ...module,
            completedAt: (await learningApi.learningModule(module.id))
              .completedAt,
          })),
        )
      : badge.modules.map((module) => ({ ...module, completedAt: null }));

    return {
      badge: { ...badge, modules },
      enrolled,
    };
  }, [badgeId]);
  const { data, error, isLoading, retry } = useApiData(load);
  const [enrolling, setEnrolling] = useState(false);
  const [enrollmentError, setEnrollmentError] = useState<string | null>(null);
  const [hasEnrolled, setHasEnrolled] = useState<boolean | null>(null);

  async function enroll() {
    setEnrolling(true);
    setEnrollmentError(null);
    try {
      await learningApi.enroll(badgeId);
      setHasEnrolled(true);
    } catch (requestError) {
      setEnrollmentError(
        requestError instanceof Error
          ? requestError.message
          : "Inscription impossible.",
      );
    } finally {
      setEnrolling(false);
    }
  }

  const enrolled = hasEnrolled ?? data?.enrolled ?? false;
  const completedModuleCount =
    data?.badge.modules.filter((module) => module.completedAt !== null)
      .length ?? 0;
  const totalModuleCount = data?.badge.modules.length ?? 0;
  const progressPct =
    totalModuleCount === 0
      ? 0
      : Math.round((completedModuleCount / totalModuleCount) * 100);

  return (
    <LearnerPageLayout backTo="/" backLabel="Tous les parcours">
      <LearningRequestState
        isLoading={isLoading}
        error={error}
        onRetry={retry}
      />
      {data && !error && (
        <>
          <section className="mb-10 max-w-5xl">
            <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
              <BadgeCheck className="size-6" />
            </div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Parcours {data.badge.code}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {getFrenchText(data.badge.titleI18n) || data.badge.code}
            </h1>
            <p className="mt-4 leading-7 text-muted-foreground">
              {getFrenchText(data.badge.descriptionI18n) ||
                "Découvre les modules de ce parcours."}
            </p>

            {user?.role === "JEUNE" && !enrolled && (
              <div className="mt-6 grid justify-items-start gap-3">
                <Button onClick={enroll} disabled={enrolling}>
                  {enrolling && (
                    <LoaderCircle className="size-4 animate-spin" />
                  )}
                  {enrolling ? "Inscription…" : "M’inscrire à ce parcours"}
                </Button>
                {enrollmentError && (
                  <p className="text-sm text-destructive" role="alert">
                    {enrollmentError}
                  </p>
                )}
              </div>
            )}
            {enrolled && (
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-primary">
                <BadgeCheck className="size-4" />
                Tu es inscrit·e à ce parcours
              </p>
            )}
          </section>

          <section aria-labelledby="modules-title" className="max-w-5xl">
            <div className="mb-5">
              <h2 id="modules-title" className="text-2xl font-semibold">
                Les modules
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {enrolled
                  ? "Choisis un module pour découvrir ses activités."
                  : "Inscris-toi pour commencer les modules de ce parcours."}
              </p>
            </div>
            {enrolled && totalModuleCount > 0 && (
              <div className="mb-6 w-full">
                <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium">Progression du parcours</span>
                  <span className="text-muted-foreground">
                    {completedModuleCount} sur {totalModuleCount} séances ·{" "}
                    {progressPct} %
                  </span>
                </div>
                <div
                  className="h-3 overflow-hidden rounded-full bg-muted"
                  role="progressbar"
                  aria-label="Progression des séances du parcours"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progressPct}
                >
                  <div
                    className="h-full rounded-full bg-primary transition-[width] duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}
            {data.badge.modules.length === 0 ? (
              <p className="text-muted-foreground">
                Aucun module n’est encore disponible.
              </p>
            ) : (
              <div className="grid gap-4">
                {data.badge.modules.map((module) => (
                  <Card key={module.id} className="border-white/80">
                    <CardHeader className="sm:flex sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                      <div className="flex items-start gap-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted font-semibold">
                          {module.order}
                        </span>
                        <div className="grid gap-1">
                          <CardTitle>
                            {getFrenchText(module.titleI18n)}
                          </CardTitle>
                          {module.keyMessageI18n && (
                            <CardDescription>
                              {getFrenchText(module.keyMessageI18n)}
                            </CardDescription>
                          )}
                        </div>
                      </div>
                      {enrolled && (
                        <div className="grid min-w-32 justify-items-end gap-2">
                          {module.completedAt && (
                            <span
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary"
                              role="status"
                            >
                              <CheckCircle2 className="size-4" />
                              Séance terminée
                            </span>
                          )}
                          <Link
                            to={`/modules/${module.id}`}
                            className={buttonVariants({ variant: "outline" })}
                          >
                            <BookOpen className="size-4" />
                            {module.completedAt ? "Revoir" : "Ouvrir"}
                          </Link>
                        </div>
                      )}
                    </CardHeader>
                  </Card>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </LearnerPageLayout>
  );
}
