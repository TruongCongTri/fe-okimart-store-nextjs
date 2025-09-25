"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import BottomNav from "@/components/layouts/BottomNav";

/**
 * Template remounts on navigation.
 * We put BottomNav here so it's re-evaluated per page (e.g., active tab).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Tiny fade-in per navigation (optional)
  useEffect(() => {
    const el = document.getElementById("__page-root");
    if (!el) return;
    el.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 160,
      easing: "ease-out",
    });
  }, [pathname]);

  return (
    <div id="__page-root">
      {/* Add bottom padding so content doesn't feel cramped above sticky footer */}
      <div className="overflow-x-hidden pb-16">{children}</div>

      <BottomNav />
    </div>
  );
}
