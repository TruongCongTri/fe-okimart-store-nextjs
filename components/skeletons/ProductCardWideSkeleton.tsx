import Skeleton, { TextLine } from "./Skeleton";

// components/cards/ProductCardWideSkeleton.tsx (Server Component)
export default function ProductCardWideSkeleton() {
  return (
    <div className="rounded-2xl border border-neutral-200 p-3">
      {/* media */}
      <Skeleton className="mb-2 h-28 w-full rounded-t-2xl" />

      {/* name + price (same layout as wide card) */}
      <div className="space-y-2">
        <TextLine widthClass="w-9/12" heightClass="h-4" />
        <TextLine widthClass="w-5/12" heightClass="h-4" />
      </div>
    </div>
  );
}
