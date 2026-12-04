import { useCallback, useEffect, useState } from "react";

const readStorage = <T>(key: string, initialValue: T): T => {
  try {
    const storedValue = localStorage.getItem(key);

    return storedValue !== null ? (JSON.parse(storedValue) as T) : initialValue;
  } catch {
    return initialValue;
  }
};

const useLocalStorage = <T>(
  key: string,
  initialValue: T
): [T, (value: T | ((current: T) => T)) => void] => {
  const [value, setValue] = useState<T>(() => readStorage(key, initialValue));

  useEffect(() => {
    const syncStorage = () => {
      setValue(readStorage(key, initialValue));
    };

    window.addEventListener("local-storage", syncStorage);
    window.addEventListener("storage", syncStorage);

    return () => {
      window.removeEventListener("local-storage", syncStorage);
      window.removeEventListener("storage", syncStorage);
    };
  }, [key, initialValue]);

  const updateValue = useCallback(
    (newValue: T | ((current: T) => T)) => {
      const updatedValue =
        typeof newValue === "function"
          ? (newValue as (current: T) => T)(value)
          : newValue;

      localStorage.setItem(key, JSON.stringify(updatedValue));

      setValue(updatedValue);

      window.dispatchEvent(new Event("local-storage"));
    },
    [key, value]
  );

  return [value, updateValue];
};

export default useLocalStorage;
