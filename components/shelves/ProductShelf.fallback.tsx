// components/shelves/ProductShelfFallback.tsx
import CategorySection from "@/components/layouts/CategorySection";
import { TextLine } from "@/components/skeletons/Skeleton";

type ShelfSize = "sm" | "lg";

function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-neutral-200 p-2">
      <div className="relative mb-2 h-28 w-full overflow-hidden rounded-2xl bg-neutral-200/70">
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_1.6s_infinite]" />
      </div>
      <div className="space-y-2">
        <TextLine widthClass="w-10/12" heightClass="h-4" />
        <TextLine widthClass="w-6/12" heightClass="h-4" />
      </div>
    </div>
  );
}

function CardWideSkeleton() {
  return (
    <div className="rounded-2xl border border-neutral-200 p-3">
      <div className="relative mb-2 h-28 w-full overflow-hidden rounded-2xl bg-neutral-200/70">
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_1.6s_infinite]" />
      </div>
      <div className="space-y-2">
        <TextLine widthClass="w-9/12" heightClass="h-4" />
        <TextLine widthClass="w-5/12" heightClass="h-4" />
      </div>
    </div>
  );
}

export default function ProductShelfFallback({
  title,
  size = "sm",
  maxShow = 10,
  viewMoreHref,
}: {
  title: string;
  size?: ShelfSize;
  maxShow?: number;
  viewMoreHref?: string;
}) {
  const Skel = size === "lg" ? CardWideSkeleton : CardSkeleton;

  return (
    <CategorySection
      title={title}
      size={size}
      maxShow={maxShow}
      viewMoreHref={viewMoreHref}
      count={maxShow}
    >
      {Array.from({ length: maxShow }).map((_, i) => (
        <Skel key={i} />
      ))}
    </CategorySection>
  );
}
