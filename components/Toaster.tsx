"use client";
import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";

type Toast = { id: number; message: string };

const ToasterCtx = createContext<{ push: (message: string) => void } | null>(null);

export function ToasterProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(1);

  const remove = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const push = useCallback((message: string) => {
    const id = idRef.current++;
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => remove(id), 1400);
  }, [remove]);

  const api = useMemo(() => ({ push }), [push]);

  return (
    <ToasterCtx.Provider value={api}>
      {children}
      <ToasterViewport toasts={toasts} />
    </ToasterCtx.Provider>
  );
}

export function useToaster() {
  const ctx = useContext(ToasterCtx);
  if (!ctx) throw new Error("useToaster must be used within ToasterProvider");
  return ctx;
}

export function ToasterViewport({ toasts }: { toasts: Toast[] }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed z-50 flex flex-col gap-2 overflow-y-auto"
      style={{
        bottom: "calc(var(--bottom-nav-h, 56px) + 8px)",
        // top: "16px",
        maxHeight: "calc(100dvh - var(--bottom-nav-h, 56px) - 24px)",
        right: "max(calc((100vw - 420px) / 2 + 1rem), 1rem)",
        maxWidth: "min(calc(420px - 2rem), calc(100vw - 2rem))",
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="pointer-events-auto ml-auto w-max max-w-full rounded-lg bg-emerald-600 px-3 py-2 text-xs font-medium text-white shadow-md"
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}