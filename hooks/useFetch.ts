"use client";
import { useEffect, useState, useCallback } from "react";

interface UseFetchOptions {
  customUrl?: string; // Allow custom URL for error testing
  autoFetch?: boolean; // Control automatic fetching
}

export default function useFetch<T = any>(
  url: string | null,
  options: UseFetchOptions = {}
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const baseURL = process.env.NEXT_PUBLIC_BASE_URL;
  const { customUrl, autoFetch = true } = options;

  const fetchData = useCallback(
    (overrideUrl?: string) => {
      const targetUrl = overrideUrl || customUrl || url;
      if (!targetUrl) return;

      const MERGED_URL =
        customUrl || overrideUrl ? targetUrl : `${baseURL}/${targetUrl}`;

      const controller = new AbortController();

      setLoading(true);
      setError(null);

      fetch(MERGED_URL, { signal: controller.signal })
        .then(async (res) => {
          if (!res.ok) {
            throw new Error(
              `Failed to load data: ${res.status} ${res.statusText}`
            );
          }
          return res.json();
        })
        .then((json) => setData(json))
        .catch((err) => {
          if ((err as any).name === "AbortError") return;
          setError((err as Error).message || "Unknown error occurred");
          setData(null);
        })
        .finally(() => setLoading(false));

      return () => controller.abort();
    },
    [url, baseURL, customUrl]
  );

  // Function to trigger intentional error
  const triggerError = useCallback(() => {
    fetchData("https://invalid-api-endpoint.fake/posts");
  }, [fetchData]);

  // Wrapper for refetch to handle click events
  const handleRefetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [fetchData, autoFetch]);

  return {
    data,
    loading,
    error,
    refetch: handleRefetch,
    triggerError,
  };
}
