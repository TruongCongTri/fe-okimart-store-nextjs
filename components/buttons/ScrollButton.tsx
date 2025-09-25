"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ScrollButton({ direction, onClick }: { direction: "left" | "right"; onClick?: () => void }) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      className="grid h-8 w-8 place-items-center rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-700 transition-colors hover:border-emerald-400 active:bg-emerald-600 active:text-white"
      aria-label={direction === "left" ? "Scroll left" : "Scroll right"}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}