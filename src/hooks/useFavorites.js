import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "laju-favoritos";

export function useFavorites() {
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setFavoritos(JSON.parse(saved));
    } catch {
      // ignore corrupted storage
    }
  }, []);

  const toggleFavorito = useCallback((id) => {
    setFavoritos((prev) => {
      const next = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isFavorito = useCallback((id) => favoritos.includes(id), [favoritos]);

  return { favoritos, toggleFavorito, isFavorito };
}
