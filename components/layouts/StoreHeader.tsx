"use client";
import { MapPin, Zap } from "lucide-react";
import Rating from "../Rating";
import StockStatus from "../StockStatus";
import { useStoreInfo } from "@/hooks/useStoreInfo";
import { CircleSkeleton, TextLine } from "../skeletons/Skeleton";

export default function StoreHeader() {
  const { store, isLoading } = useStoreInfo();
  const mapsUrl = store?.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        store.address
      )}`
    : undefined;
  return (
    <section className="relative">
      {/* Top band: full width background with logo */}
      <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-green-200 py-6 border-t border-neutral-200">
        <div className="mx-auto flex max-w-[420px] items-center justify-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-green-500 border-white border-2">
            {isLoading ? (
              <CircleSkeleton size={32} className="bg-white/50" />
            ) : (
              <Zap className="h-8 w-8 text-white" />
            )}
          </div>
        </div>
      </div>

      {/* Bottom band: full width centered info */}
      <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-white border-b border-neutral-200">
        <div className="mx-auto max-w-[420px] px-4 py-4 text-center">
          {isLoading ? (
            <div className="mx-auto w-40">
              <TextLine widthClass="w-full" heightClass="h-5" />
            </div>
          ) : (
            <h1 className="text-xl font-semibold">{store?.name}</h1>
          )}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-sm">
            <Rating />
            <StockStatus />
          </div>
          {isLoading ? (
            <div className="mx-auto mt-2 w-56">
              <TextLine widthClass="w-full" heightClass="h-4" />
            </div>
          ) : (
            store?.address && (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-1 text-sm text-emerald-700 hover:underline"
              >
                <MapPin className="h-4 w-4" /> {store.address}
              </a>
            )
          )}
        </div>
      </div>
    </section>
  );
}
