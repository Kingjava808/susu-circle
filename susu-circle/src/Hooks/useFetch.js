import { useCallback, useEffect, useRef, useState } from "react";
import api from "../api";

function useFetch(url, enabled = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);
  const requestId = useRef(0);
  const controllers = useRef(new Set());

  const fetchData = useCallback(async () => {
    if (!enabled) return null;

    const controller = new AbortController();
    const currentRequestId = ++requestId.current;
    controllers.current.add(controller);
    setLoading(true);
    setError(null);

    try {
      const response = await api.get(url, {
        signal: controller.signal,
      });

      if (currentRequestId === requestId.current) {
        setData(response.data);
      }

      return response.data;
    } catch (cause) {
      if (controller.signal.aborted) return null;

      const fetchError =
        cause instanceof Error
          ? cause
          : new Error("An unexpected error occurred.");

      if (currentRequestId === requestId.current) {
        setError(fetchError);
      }

      throw fetchError;
    } finally {
      controllers.current.delete(controller);
      if (currentRequestId === requestId.current) {
        setLoading(false);
      }
    }
  }, [url, enabled]);

  useEffect(() => {
    let cancelled = false;
    const activeControllers = controllers.current;

    if (enabled) {
      Promise.resolve().then(() => {
        if (!cancelled) {
          fetchData().catch(() => {});
        }
      });
    }

    return () => {
      cancelled = true;
      requestId.current += 1;
      activeControllers.forEach((controller) => controller.abort());
      activeControllers.clear();
    };
  }, [enabled, fetchData]);

  function refetch() {
    return fetchData();
  }

  return {
    data: enabled ? data : null,
    loading: enabled ? loading : false,
    error: enabled ? error : null,
    refetch,
  };
}

export default useFetch;
