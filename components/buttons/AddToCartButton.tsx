"use client";
import { useEffect, useState } from "react";
import { Check, Plus } from "lucide-react";
import { useToaster } from "@/components/Toaster";

type Size = "sm" | "md";

export default function AddToCartButton({
  productName,
  size = "sm",
  toastMessage,
}: {
  productName: string;
  size?: Size;
  toastMessage?: (name: string) => string;
}) {
  const [added, setAdded] = useState(false);
  const { push } = useToaster();

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 700); // slight delay before normal state
    return () => clearTimeout(t);
  }, [added]);

  function handleClick() {
    if (added) return; // block clicks while animating
    push?.(toastMessage ? toastMessage(productName) : `${productName} added to cart`);
    setAdded(true);
  }

  const box = size === "md" ? "h-9 w-9 min-w-[2.25rem]" : "h-7 w-7 min-w-[1.75rem]";
  const icon = size === "md" ? "h-5 w-5" : "h-4 w-4";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={added}
      aria-disabled={added}
      aria-label="Add to cart"
      className={`relative grid ${box} place-items-center rounded-full border transition-colors ${
        added
          ? "cursor-not-allowed border-emerald-600 bg-emerald-600 text-white"
          : "cursor-pointer border-neutral-300 bg-white text-neutral-700 hover:border-emerald-400 hover:bg-neutral-50"
      }`}
    >
      <span
        className={`transition-opacity ${added ? "opacity-0" : "opacity-100"}`}
      >
        <Plus className={icon} />
      </span>
      <span
        className={`absolute transition-opacity ${
          added ? "opacity-100" : "opacity-0"
        }`}
      >
        <Check className={icon} />
      </span>
    </button>
  );
}
