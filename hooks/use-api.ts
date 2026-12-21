"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

type State<T> = { path: string; run: number; data?: T; error?: string };

/** Loads `path` from the server. Pass null to skip. Call reload() after a change. */
export function useApi<T>(path: string | null) {
  const [run, setRun] = useState(0);
  const [state, setState] = useState<State<T> | null>(null);

  useEffect(() => {
    if (!path) return;
    let cancelled = false;
    api<T>(path)
      .then((data) => !cancelled && setState({ path, run, data }))
      .catch((err: Error) => !cancelled && setState({ path, run, error: err.message }));
    return () => {
      cancelled = true;
    };
  }, [path, run]);

  const reload = useCallback(() => setRun((n) => n + 1), []);
  const current = state && state.path === path ? state : null;
  return {
    data: current?.data,
    error: current?.error,
    // still loading until a result for this exact path has arrived
    loading: path !== null && !current,
    reload,
  };
}
