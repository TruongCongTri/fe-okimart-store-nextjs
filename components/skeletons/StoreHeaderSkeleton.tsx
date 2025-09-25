import { CircleSkeleton, TextLine } from "./Skeleton";

export default function StoreHeaderSkeleton() {
  return (
    <section className="relative">
      {/* Top band: full-width with centered logo circle */}
      <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen border-t border-neutral-200 bg-emerald-600 py-6">
        <div className="mx-auto flex max-w-[420px] items-center justify-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-white/20">
            <CircleSkeleton size={32} className="bg-white/50" />
          </div>
        </div>
      </div>

      {/* Bottom band: full-width info area */}
      <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-[420px] px-4 py-4 text-center">
          {/* Store name */}
          <div className="mx-auto mb-2 w-40">
            <TextLine widthClass="w-full" heightClass="h-5" />
          </div>

          {/* Rating + In stock pills (approx layout) */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-sm">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-neutral-500">
              <div className="h-4 w-4 rounded bg-neutral-200/80" />
              <TextLine widthClass="w-8" heightClass="h-3" />
              <TextLine widthClass="w-10" heightClass="h-3" />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-neutral-500">
              <span className="inline-block h-2 w-2 rounded-full bg-neutral-300" />
              <TextLine widthClass="w-16" heightClass="h-3" />
            </div>
          </div>

          {/* Address line */}
          <div className="mx-auto mt-2 w-56">
            <TextLine widthClass="w-full" heightClass="h-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
