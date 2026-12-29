import { LoaderCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type LearningRequestStateProps = {
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
};

export function LearningRequestState({
  isLoading,
  error,
  onRetry,
}: LearningRequestStateProps) {
  if (isLoading) {
    return (
      <div className="flex items-center gap-3 py-12 text-muted-foreground" role="status">
        <LoaderCircle className="size-5 animate-spin" />
        <span>Chargement du parcours…</span>
      </div>
    );
  }

  if (!error) return null;

  return (
    <Card className="max-w-xl border-destructive/30">
      <CardHeader>
        <CardTitle>Impossible de charger ces informations</CardTitle>
        <CardDescription role="alert">{error}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={onRetry}>
          <RefreshCw className="size-4" />
          Réessayer
        </Button>
      </CardContent>
    </Card>
  );
}
