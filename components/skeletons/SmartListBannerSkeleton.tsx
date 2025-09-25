import { Zap } from "lucide-react";
import { Pill, TextLine } from "@/components/skeletons/Skeleton";

export default function SmartListBannerSkeleton() {
  return (
    <section className="px-4 pt-4">
      <div className="rounded-2xl bg-gradient-to-b from-emerald-500 to-emerald-600 p-4 text-white">
        <div className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-white/15">
            <Zap className="h-6 w-6 opacity-60" />
          </div>
          <div className="flex-1">
            <div className="mb-1">
              <TextLine widthClass="w-40" heightClass="h-4" className="bg-white/30" />
            </div>
            <TextLine widthClass="w-56" heightClass="h-3" className="bg-white/25" />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Pill><TextLine widthClass="w-10" heightClass="h-3" className="bg-white/40" /></Pill>
          <Pill><TextLine widthClass="w-12" heightClass="h-3" className="bg-white/40" /></Pill>
          <Pill><TextLine widthClass="w-16" heightClass="h-3" className="bg-white/40" /></Pill>
        </div>

        <div className="mt-3">
          <span className="inline-flex items-center gap-2 rounded-xl bg-white/70 px-4 py-2 text-sm font-medium text-emerald-700/70">
            <TextLine widthClass="w-24" heightClass="h-4" />
          </span>
        </div>
      </div>
    </section>
  );
}
