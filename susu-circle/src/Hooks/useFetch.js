import { useEffect, useState } from "react";

function useFetch(url, enabled = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);
  const [requestNumber, setRequestNumber] = useState(0);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const controller = new AbortController();
    let isCurrentRequest = true;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(
            `Request failed with status ${response.status} for ${url}.`
          );
        }

        const result = await response.json();

        if (isCurrentRequest) {
          setData(result);
        }
      } catch (cause) {
        if (isCurrentRequest && !controller.signal.aborted) {
          const fetchError =
            cause instanceof Error
              ? cause
              : new Error("An unexpected error occurred while fetching data.");
          setError(fetchError);
        }
      } finally {
        if (isCurrentRequest) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      isCurrentRequest = false;
      controller.abort();
    };
  }, [url, enabled, requestNumber]);

  function refetch() {
    setRequestNumber((currentNumber) => currentNumber + 1);
  }

  return {
    data: enabled ? data : null,
    loading: enabled ? loading : false,
    error: enabled ? error : null,
    refetch,
  };
}

export default useFetch;
