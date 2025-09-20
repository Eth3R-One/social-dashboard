"use client";
import { useEffect, useState, useCallback } from "react";

export default function useFetch<T = any>(url: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  const fetchData = useCallback(() => {
    if (!url) return;
    const MERGED_URL = `${baseURL}/${url}`;
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(MERGED_URL, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`${res.status} ${res.statusText} ${text}`);
        }
        return res.json();
      })
      .then((json) => setData(json))
      .catch((err) => {
        if ((err as any).name === "AbortError") return;
        setError((err as Error).message || "Unknown error");
        setData(null);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [url, baseURL]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
