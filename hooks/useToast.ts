"use client";

import { useState, useCallback } from "react";

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

let globalToasts: Toast[] = [];
let globalListeners: Array<() => void> = [];

function emit() {
  globalListeners.forEach((l) => l());
}

export function showToast(message: string, type: Toast["type"] = "success") {
  const id = Math.random().toString(36).slice(2);
  globalToasts = [...globalToasts, { id, message, type }];
  emit();
  setTimeout(() => {
    globalToasts = globalToasts.filter((t) => t.id !== id);
    emit();
  }, 3000);
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>(globalToasts);

  const subscribe = useCallback(() => {
    const listener = () => setToasts([...globalToasts]);
    globalListeners.push(listener);
    return () => {
      globalListeners = globalListeners.filter((l) => l !== listener);
    };
  }, []);

  // Subscribe on first render
  useState(() => {
    const unsub = subscribe();
    return unsub;
  });

  return { toasts };
}
