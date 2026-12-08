"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";

export function ToastViewport() {
  const { toasts, dismissToast } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="no-print fixed bottom-20 right-4 z-[90] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 md:bottom-6"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-start gap-3 border px-4 py-3 text-sm ${
            t.variant === "error"
              ? "border-[#C9707F] bg-[#F7DADC] text-[#3A2A22]"
              : t.variant === "success"
                ? "border-[#D9962B] bg-[#1B2F6B] text-[#FBF5EC]"
                : "border-[#E6D8C5] bg-[#FBF5EC] text-[#3A2A22]"
          }`}
        >
          {t.variant === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4DDA8]" />
          ) : t.variant === "error" ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C9707F]" />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2F6B]" />
          )}
          <div className="min-w-0 flex-1">
            <p className="font-medium leading-snug">{t.title}</p>
            {t.description ? (
              <p className="mt-0.5 text-xs opacity-85">{t.description}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            aria-label="Dismiss notification"
            className="p-1 opacity-75 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
