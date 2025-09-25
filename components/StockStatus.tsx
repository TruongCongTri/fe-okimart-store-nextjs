"use client";
import { useStoreStatus } from "@/hooks/useStoreStatus";
import { Dot, Pill } from "./skeletons/Skeleton";
export default function StockStatus() {
  const { status, isLoading } = useStoreStatus();
  const inStock = status?.inStock;
  if (isLoading) {
    return (
      <Pill>
        <Dot />
        Checking…
      </Pill>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-1 ${
        inStock ? "text-emerald-600" : "text-neutral-400"
      }`}
    >
      • {inStock ? "In stock" : "Out of stock"}
    </span>
  );
}
