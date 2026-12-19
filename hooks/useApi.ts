"use client";

import { useCallback, useEffect, useState } from "react";
import { api, errorMessage } from "@/lib/api";

interface State<T> {
  key: string;
  data?: T;
  error?: string;
}

/** GET a resource; `reload` refetches without flashing the previous view away. */
export function useApi<T>(path: string | null, { auth = false } = {}) {
  const [state, setState] = useState<State<T>>({ key: "" });
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    api<T>(path, { auth, signal: controller.signal })
      .then((data) => setState({ key: path, data }))
      .catch((error) => {
        if (!controller.signal.aborted) setState({ key: path, error: errorMessage(error) });
      });
    return () => controller.abort();
  }, [path, auth, version]);

  const fresh = state.key === path;
  return {
    data: state.data,
    error: fresh ? state.error : undefined,
    loading: Boolean(path) && !fresh,
    reload,
  };
}
