"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Info } from "lucide-react";

export interface ToastMessage {
  id: number;
  message: string;
  tone?: "success" | "info";
}

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  return (
    <div
      className="pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 justify-center px-4"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        {toast ? (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-[#0F172A] px-4 py-2.5 text-[13px] font-medium text-white shadow-[0_8px_30px_rgba(15,23,42,0.16)]"
          >
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/15">
              {toast.tone === "info" ? (
                <Info className="h-2.5 w-2.5 text-white" />
              ) : (
                <Check className="h-2.5 w-2.5 text-emerald-300" />
              )}
            </span>
            <span className="whitespace-nowrap">{toast.message}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
