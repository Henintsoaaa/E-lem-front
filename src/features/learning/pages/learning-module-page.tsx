import { useCallback } from "react";
import { ArrowRight, Clock3 } from "lucide-react";
import { Link, useParams } from "react-router";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getFrenchText, learningApi } from "@/features/learning/api/learning.api";
import { LearningRequestState } from "@/features/learning/components/learning-request-state";
import { LearnerPageLayout } from "@/features/learning/components/learner-page-layout";
import { useApiData } from "@/features/learning/hooks/use-api-data";

const activityTypeLabels: Record<string, string> = {
  QUIZ: "Quiz",
  TEXTE: "Réflexion",
  FICHIER: "Fichier",
  DEFI: "Défi",
  LECTURE: "Lecture",
};

export function LearningModulePage() {
  const { moduleId = "" } = useParams();
  const load = useCallback(
    () => learningApi.learningModule(moduleId),
    [moduleId],
  );
  const { data: module, error, isLoading, retry } = useApiData(load);

  return (
    <LearnerPageLayout
      backTo={module ? `/badges/${module.badgeId}` : "/"}
      backLabel="Retour au parcours"
    >
      <LearningRequestState isLoading={isLoading} error={error} onRetry={retry} />
      {module && !error && (
        <>
          <section className="mb-10 max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Module {module.order}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {getFrenchText(module.titleI18n)}
            </h1>
            {module.keyMessageI18n && (
              <p className="mt-4 leading-7 text-muted-foreground">
                {getFrenchText(module.keyMessageI18n)}
              </p>
            )}
          </section>

          {module.completedAt && (
            <p
              className="mb-8 inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-3 text-sm font-medium text-primary"
              role="status"
            >
              <span aria-hidden="true">✓</span>
              Séance terminée le{" "}
              {new Intl.DateTimeFormat("fr-FR", {
                dateStyle: "long",
              }).format(new Date(module.completedAt))}
            </p>
          )}

          <section aria-labelledby="activities-title">
            <h2 id="activities-title" className="mb-5 text-2xl font-semibold">
              Les activités
            </h2>
            {module.activities.length === 0 ? (
              <p className="text-muted-foreground">Aucune activité n’est encore disponible.</p>
            ) : (
              <div className="grid gap-4">
                {module.activities.map((activity) => (
                  <Link
                    key={activity.id}
                    to={`/activities/${activity.id}`}
                    className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <Card className="border-white/80 transition hover:-translate-y-0.5 hover:shadow-md">
                      <CardHeader className="flex flex-row items-center justify-between gap-5">
                        <div className="grid gap-2">
                          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                            Activité {activity.order} · {activityTypeLabels[activity.type] ?? activity.type}
                          </p>
                          <CardTitle>{getFrenchText(activity.titleI18n)}</CardTitle>
                          <CardDescription className="flex flex-wrap gap-x-4 gap-y-1">
                            {activity.durationMinutes !== null && (
                              <span className="inline-flex items-center gap-1">
                                <Clock3 className="size-4" />
                                {activity.durationMinutes} min
                              </span>
                            )}
                            <span>{activity.mandatory ? "Obligatoire" : "Facultative"}</span>
                          </CardDescription>
                        </div>
                        <ArrowRight className="size-5 shrink-0 text-muted-foreground" />
                      </CardHeader>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </LearnerPageLayout>
  );
}
