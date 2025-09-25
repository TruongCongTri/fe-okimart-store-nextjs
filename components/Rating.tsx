"use client";
import { Star } from "lucide-react";
import { useStoreRating } from "@/hooks/useStoreRating";
import { Pill, TextLine } from "./skeletons/Skeleton";
export default function Rating() {
  const { rating, isLoading } = useStoreRating();
  if (isLoading || !rating) {
    return (
      <Pill>
        <Star className="h-4 w-4" />
        <TextLine widthClass="w-8" heightClass="h-3" />
        <TextLine widthClass="w-10" heightClass="h-3" />
      </Pill>
    );
  }
  return (
    <span className="inline-flex items-center gap-1">
      <Star className="h-4 w-4 text-yellow-500" /> {rating.rating.toFixed(1)}
      <span className="text-neutral-500">({rating.count.toLocaleString()})</span>
    </span>
  );
}
