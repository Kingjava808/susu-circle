import { useEffect, useState } from "react";

function readStoredValue(key, initialValue) {
  if (typeof window === "undefined") {
    return initialValue;
  }

  try {
    const storedValue = window.localStorage.getItem(key);
    return storedValue === null ? initialValue : JSON.parse(storedValue);
  } catch (error) {
    console.error(`Unable to read localStorage key "${key}".`, error);
    return initialValue;
  }
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() =>
    readStoredValue(key, initialValue)
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const serializedValue = JSON.stringify(value);

      if (serializedValue === undefined) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, serializedValue);
      }
    } catch (error) {
      console.error(`Unable to save localStorage key "${key}".`, error);
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
