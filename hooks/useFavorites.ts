"use client";

import { useState, useEffect, useCallback } from "react";

let favIds: string[] = [];
let loaded = false;
let listeners: Array<() => void> = [];

function emit() {
  listeners.forEach((l) => l());
}

export function useFavorites() {
  const [ids, setIds] = useState<string[]>(favIds);

  useEffect(() => {
    if (!loaded) {
      loaded = true;
      fetch("/api/favorites")
        .then((r) => r.json())
        .then((data) => {
          favIds = data.ids || [];
          emit();
        })
        .catch(() => {});
    }
    const listener = () => setIds([...favIds]);
    listeners.push(listener);
    setIds([...favIds]);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  }, []);

  const toggle = useCallback(async (productId: string) => {
    const res = await fetch(`/api/favorites/${productId}`, { method: "POST" });
    if (res.status === 401) return false; // not logged in
    const data = await res.json();
    if (data.favorited) {
      favIds = [...favIds, productId];
    } else {
      favIds = favIds.filter((id) => id !== productId);
    }
    emit();
    return true;
  }, []);

  const isFav = useCallback((productId: string) => ids.includes(productId), [ids]);

  return { ids, toggle, isFav };
}
