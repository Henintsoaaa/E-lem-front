import { useCallback, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileText,
  LoaderCircle,
  LockKeyhole,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getFrenchText,
  learningApi,
} from "@/features/learning/api/learning.api";
import { JsonContent } from "@/features/learning/components/json-content";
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

const questionTypeLabels: Record<string, string> = {
  QCM: "Choisis une réponse",
  VRAI_FAUX: "Vrai ou faux",
  OUVERTE: "Question ouverte",
};

export function ActivityPage() {
  const { activityId = "" } = useParams();
  const [selectedChoices, setSelectedChoices] = useState<
    Record<string, string>
  >({});
  const [completionError, setCompletionError] = useState<string | null>(null);
  const [isCompleting, setIsCompleting] = useState(false);
  const navigate = useNavigate();
  const load = useCallback(async () => {
    const activity = await learningApi.activity(activityId);
    const module = await learningApi.learningModule(activity.moduleId);
    const activityIndex = module.activities.findIndex(
      (moduleActivity) => moduleActivity.id === activity.id,
    );
    return {
      activity,
      module,
      nextActivity: module.activities[activityIndex + 1] ?? null,
    };
  }, [activityId]);
  const { data, error, isLoading, retry } = useApiData(load);
  const activity = data?.activity;
  const sessionCompleted = data?.module.completedAt != null;

  async function completeSession() {
    if (!data) return;
    setCompletionError(null);
    setIsCompleting(true);
    try {
      await learningApi.completeModule(data.module.id);
      navigate(`/badges/${data.module.badgeId}`, { replace: true });
    } catch (requestError) {
      setCompletionError(
        requestError instanceof Error
          ? requestError.message
          : "Impossible de marquer la séance comme terminée.",
      );
    } finally {
      setIsCompleting(false);
    }
  }

  return (
    <LearnerPageLayout
      backTo={activity ? `/modules/${activity.moduleId}` : "/"}
      backLabel="Retour au module"
    >
      <LearningRequestState
        isLoading={isLoading}
        error={error}
        onRetry={retry}
      />
      {activity && !error && (
        <article className="mx-auto max-w-3xl">
          <header className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Activité {activity.order} ·{" "}
              {activityTypeLabels[activity.type] ?? activity.type}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {getFrenchText(activity.titleI18n)}
            </h1>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {activity.durationMinutes !== null && (
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="size-4" />
                  {activity.durationMinutes} minutes
                </span>
              )}
              <span>
                {activity.mandatory
                  ? "Activité obligatoire"
                  : "Activité facultative"}
              </span>
            </div>
          </header>

          {activity.objectiveI18n && (
            <Card className="mb-5 border-primary/15 bg-primary/3">
              <CardHeader>
                <CardTitle className="text-lg">Objectif</CardTitle>
                <CardDescription className="text-sm leading-6 text-foreground">
                  {getFrenchText(activity.objectiveI18n)}
                </CardDescription>
              </CardHeader>
            </Card>
          )}

          {activity.instructionI18n && (
            <Card className="mb-5">
              <CardHeader>
                <CardTitle className="text-lg">Consignes</CardTitle>
                <CardDescription className="whitespace-pre-wrap text-sm leading-7 text-foreground">
                  {getFrenchText(activity.instructionI18n)}
                </CardDescription>
              </CardHeader>
            </Card>
          )}

          {activity.configuration && (
            <Card className="mb-5">
              <CardHeader>
                <CardTitle className="text-lg">À découvrir</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-6">
                <JsonContent value={activity.configuration} />
              </CardContent>
            </Card>
          )}

          {activity.questions.length > 0 && (
            <section aria-labelledby="questions-title" className="mb-8">
              <h2 id="questions-title" className="mb-4 text-2xl font-semibold">
                Questions
              </h2>
              {activity.type === "QUIZ" && (
                <p className="mb-4 text-sm text-muted-foreground" role="status">
                  {Object.keys(selectedChoices).length} /{" "}
                  {activity.questions.length} réponses choisies. Tes choix ne
                  sont pas encore enregistrés par la plateforme.
                </p>
              )}
              <div className="grid gap-4">
                {activity.questions.map((question) => (
                  <Card key={question.id}>
                    <CardHeader>
                      <p className="text-sm font-medium text-primary">
                        {questionTypeLabels[question.type] ?? question.type}
                      </p>
                      <CardTitle
                        id={`question-${question.id}`}
                        className="text-base"
                      >
                        {getFrenchText(question.statementI18n)}
                      </CardTitle>
                      {question.choices.length > 0 && (
                        <fieldset
                          aria-labelledby={`question-${question.id}`}
                          className="grid gap-2 pt-2"
                        >
                          {question.choices.map((choice, index) => (
                            <label
                              key={choice.id}
                              className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 ${
                                selectedChoices[question.id] === choice.id
                                  ? "border-primary bg-primary/5"
                                  : "bg-background hover:bg-muted/50"
                              }`}
                            >
                              <input
                                type="radio"
                                name={`question-${question.id}`}
                                value={choice.id}
                                checked={
                                  selectedChoices[question.id] === choice.id
                                }
                                onChange={() =>
                                  setSelectedChoices((previous) => ({
                                    ...previous,
                                    [question.id]: choice.id,
                                  }))
                                }
                                className="sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                                  selectedChoices[question.id] === choice.id
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted"
                                }`}
                              >
                                {selectedChoices[question.id] === choice.id ? (
                                  <CheckCircle2 className="size-4" />
                                ) : (
                                  String.fromCharCode(65 + index)
                                )}
                              </span>
                              <span className="pt-0.5">
                                {getFrenchText(choice.textI18n)}
                              </span>
                            </label>
                          ))}
                        </fieldset>
                      )}
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {activity.resources.length > 0 && (
            <section aria-labelledby="resources-title" className="mb-8">
              <h2 id="resources-title" className="mb-4 text-2xl font-semibold">
                Ressources
              </h2>
              <div className="grid gap-4">
                {activity.resources.map((resource) => (
                  <Card key={resource.id}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-base">
                        <FileText className="size-4 text-primary" />
                        {resource.type}
                      </CardTitle>
                      <CardDescription>
                        Langue : {resource.language}
                      </CardDescription>
                    </CardHeader>
                    {resource.content !== null && (
                      <CardContent className="text-sm leading-6">
                        <JsonContent value={resource.content} />
                      </CardContent>
                    )}
                    {resource.content === null && resource.fileKey && (
                      <CardContent className="flex items-start gap-2 text-sm text-muted-foreground">
                        <LockKeyhole className="mt-0.5 size-4 shrink-0" />
                        Cette ressource est référencée dans la bibliothèque de
                        fichiers.
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </section>
          )}

          {activity.privateResponse && (
            <p className="inline-flex items-center gap-2 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">
              <LockKeyhole className="size-4" />
              Ta réponse à cette activité est privée.
            </p>
          )}

          <nav
            aria-label="Navigation entre les activités"
            className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-6"
          >
            <Link
              to={`/modules/${activity.moduleId}`}
              className={buttonVariants({ variant: "outline" })}
            >
              Retour au module
            </Link>
            {data.nextActivity ? (
              <Link
                to={`/activities/${data.nextActivity.id}`}
                className={buttonVariants()}
              >
                Activité suivante
                <ArrowRight className="size-4" />
              </Link>
            ) : (
              <div className="grid justify-items-end gap-3">
                {sessionCompleted ? (
                  <p
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary"
                    role="status"
                  >
                    <CheckCircle2 className="size-5" />
                    Séance terminée
                  </p>
                ) : (
                  <Button onClick={completeSession} disabled={isCompleting}>
                    {isCompleting ? (
                      <LoaderCircle className="size-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="size-4" />
                    )}
                    {isCompleting ? "Enregistrement…" : "Terminer la séance"}
                  </Button>
                )}
                {completionError && (
                  <p className="text-sm text-destructive" role="alert">
                    {completionError}
                  </p>
                )}
                {sessionCompleted && (
                  <Link
                    to={`/badges/${data.module.badgeId}`}
                    className={buttonVariants({ variant: "outline" })}
                  >
                    Retour au parcours
                  </Link>
                )}
              </div>
            )}
          </nav>
        </article>
      )}
    </LearnerPageLayout>
  );
}
