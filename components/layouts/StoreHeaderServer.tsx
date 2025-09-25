import { MapPin, Zap, Star } from "lucide-react";
import { getStoreInfo, getStoreRating, getStoreStatus } from "@/lib/server-data";

export default async function StoreHeader() {
  const [store, rating, status] = await Promise.all([
    getStoreInfo(),
    getStoreRating(), // revalidate: 15s
    getStoreStatus(), // revalidate: 10s
  ]);

  const mapsUrl = store.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}`
    : undefined;

  return (
    <section className="relative">
      {/* Top band */}
      <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen border-t border-neutral-200 bg-emerald-600 py-6">
        <div className="mx-auto flex max-w-[420px] items-center justify-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-white/20">
            <Zap className="h-8 w-8 text-white" />
          </div>
        </div>
      </div>

      {/* Bottom band */}
      <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-[420px] px-4 py-4 text-center">
          <h1 className="text-xl font-semibold">{store.name}</h1>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-sm">
            {/* Rating */}
            <span className="inline-flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500" /> {rating.rating.toFixed(1)}
              <span className="text-neutral-500">({rating.count.toLocaleString()})</span>
            </span>
            {/* Stock */}
            <span className={`inline-flex items-center gap-1 ${status.inStock ? "text-emerald-600" : "text-neutral-400"}`}>
              • {status.inStock ? "In stock" : "Out of stock"}
            </span>
          </div>

          {store.address && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-1 text-sm text-emerald-700 hover:underline"
            >
              <MapPin className="h-4 w-4" /> {store.address}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
