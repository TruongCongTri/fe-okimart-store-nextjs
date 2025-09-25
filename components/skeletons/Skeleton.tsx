"use client";
import React from "react";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div className={cx("relative overflow-hidden rounded-md bg-neutral-200/80", className)}>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-full block w-1/2 translate-x-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
        style={{ animation: "shimmer 1.6s infinite" }}
      />
    </div>
  );
}

export function TextLine({ widthClass = "w-24", heightClass = "h-4", className = "" }: { widthClass?: string; heightClass?: string; className?: string }) {
  return <Skeleton className={cx(widthClass, heightClass, className)} />;
}

export function CircleSkeleton({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={cx("relative overflow-hidden rounded-full bg-neutral-200/80", className)} style={{ width: size, height: size }}>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-full block w-1/2 translate-x-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
        style={{ animation: "shimmer 1.6s infinite" }}
      />
    </div>
  );
}

export function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-neutral-500", className)}>
      {children}
    </span>
  );
}

export function Dot({ className = "" }: { className?: string }) {
  return <span className={cx("inline-block h-2 w-2 rounded-full bg-neutral-300", className)} />;
}
