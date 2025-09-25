import { Zap } from "lucide-react";
import SmartBadge from "@/components/SmartBadge";            // client
import SmartCTAButton from "@/components/buttons/SmartCTAButton";    // client
import { getSmartListBadges } from "@/lib/server-data";      // server fetcher

export default async function SmartListBanner() {
  const badges = await getSmartListBadges();

  return (
    <section className="px-4 pt-4">
      <div className="rounded-2xl bg-gradient-to-b from-emerald-500 to-emerald-600 p-4 text-white">
        {/* Top: logo + copy */}
        <div className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-white/15">
            <Zap className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-[15px] font-semibold">From list to cart</h3>
            <p className="text-xs opacity-90">Shop all your groceries in one search</p>
          </div>
        </div>

        {/* Bottom: badges + CTA */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {badges.map((b) => (
            <SmartBadge key={b.id} item={b} />
          ))}
        </div>

        <div className="mt-3">
          <SmartCTAButton href="/smart-list">Try Smart List</SmartCTAButton>
        </div>
      </div>
    </section>
  );
}
