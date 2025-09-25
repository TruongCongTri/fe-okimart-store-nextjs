"use client";
import { useSmartListBadges } from "@/hooks/useSmartListBadge";
import { Zap } from "lucide-react";
import { Pill, TextLine } from "../skeletons/Skeleton";
import SmartBadge from "../SmartBadge";
import SmartCTAButton from "../buttons/SmartCTAButton";

export default function SmartListBanner() {
  const { badges, isLoading } = useSmartListBadges();
  return (
    <section className="px-4 pt-4">
      <div className="rounded-2xl bg-gradient-to-b from-emerald-500 to-emerald-600 p-4 text-white">
        {/* Top part: logo + text */}
        <div className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-white/15">
            <Zap className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-[15px] font-semibold">From list to cart</h3>
            <p className="text-xs opacity-90">Shop all your groceries in one search</p>
          </div>
        </div>

        {/* Bottom part: badges + button */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {isLoading ? (
            <>
              <Pill><TextLine widthClass="w-10" heightClass="h-3" /></Pill>
              <Pill><TextLine widthClass="w-12" heightClass="h-3" /></Pill>
              <Pill><TextLine widthClass="w-12" heightClass="h-3" /></Pill>
            </>
          ) : (
            badges.map((b) => <SmartBadge key={b.id} item={b} />)
          )}
        </div>

        <div className="mt-3">
          <SmartCTAButton href="/smart-list">Try Smart List</SmartCTAButton>
        </div>
      </div>
    </section>
  );
}