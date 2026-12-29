import { useCallback, useEffect, useState } from "react";

export function useApiData<T>(load: () => Promise<T>) {
  const [retryCount, setRetryCount] = useState(0);
  const [result, setResult] = useState<{
    load: () => Promise<T>;
    retryCount: number;
    data: T | null;
    error: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;

    load()
      .then((result) => {
        if (active) {
          setResult({ load, retryCount, data: result, error: null });
        }
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        setResult({
          load,
          retryCount,
          data: null,
          error:
            requestError instanceof Error
              ? requestError.message
              : "Impossible de charger ces informations.",
        });
      });

    return () => {
      active = false;
    };
  }, [load, retryCount]);

  const retry = useCallback(() => {
    setRetryCount((count) => count + 1);
  }, []);

  const currentResult =
    result?.load === load && result.retryCount === retryCount ? result : null;

  return {
    data: currentResult?.data ?? null,
    error: currentResult?.error ?? null,
    isLoading: currentResult === null,
    retry,
  };
}
