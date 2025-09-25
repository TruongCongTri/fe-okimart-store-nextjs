import Skeleton, { TextLine } from "./Skeleton";

export default function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl border border-neutral-200 p-2">
      {/* media */}
      <Skeleton className="mb-2 h-28 w-full rounded-t-2xl" />

      {/* name + price (same layout as card) */}
      <div className="space-y-2">
        <TextLine widthClass="w-11/12" heightClass="h-4" />
        <TextLine widthClass="w-6/12" heightClass="h-4" />
      </div>
    </div>
  );
}
