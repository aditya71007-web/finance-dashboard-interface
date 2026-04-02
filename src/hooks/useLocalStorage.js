import { useEffect } from "react";

export default function useLocalStorage(key, data, setData) {
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved) setData(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(data));
  }, [data]);
}
