"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiCheck, HiX, HiInformationCircle } from "react-icons/hi";
import type { Toast } from "@/hooks/useToast";

let globalToasts: Toast[] = [];
let listeners: Array<(t: Toast[]) => void> = [];

function emit() {
  listeners.forEach((l) => l([...globalToasts]));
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

const config = {
  success: { icon: HiCheck, bg: "bg-emerald-500 dark:bg-emerald-400" },
  error: { icon: HiX, bg: "bg-red-500 dark:bg-red-400" },
  info: { icon: HiInformationCircle, bg: "bg-accent" },
};

export default function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    listeners.push(setToasts);
    return () => {
      listeners = listeners.filter((l) => l !== setToasts);
    };
  }, []);

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-[100] flex flex-col gap-2.5 items-center sm:items-end">
      <AnimatePresence>
        {toasts.map((toast) => {
          const { icon: Icon, bg } = config[toast.type];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="glass-strong rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3 w-full sm:w-auto sm:min-w-[260px] max-w-sm"
            >
              <div className={`${bg} w-7 h-7 rounded-full flex items-center justify-center shrink-0`}>
                <Icon className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm font-medium flex-1 min-w-0">{toast.message}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
