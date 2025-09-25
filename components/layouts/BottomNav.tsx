"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Home, Package, User } from "lucide-react";

type Item = { href: string; label: string; icon: React.ReactNode };

export default function BottomNav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const el = navRef.current;
    if (!el) return;

    const ro = new ResizeObserver(() => {
      root.style.setProperty("--bottom-nav-h", `${el.offsetHeight}px`);
    });
    ro.observe(el);

    // set once on mount too
    root.style.setProperty("--bottom-nav-h", `${el.offsetHeight}px`);

    // update on viewport resize
    const onResize = () => root.style.setProperty("--bottom-nav-h", `${el.offsetHeight}px`);
    window.addEventListener("resize", onResize);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      // optional cleanup: root.style.removeProperty("--bottom-nav-h");
    };
  }, []);

  const items: Item[] = [
    { href: "/", label: "Home", icon: <Home className="h-5 w-5" /> },
    { href: "/orders", label: "Orders", icon: <Package className="h-5 w-5" /> },
    { href: "/profile", label: "Profile", icon: <User className="h-5 w-5" /> },
  ];

  return (
    <footer
      ref={navRef}
      className="sticky bottom-0 z-40 border-t border-neutral-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60"
    >
      <nav className="flex items-center justify-around p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {items.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 rounded-xl px-3 py-1 text-xs ${
                active ? "text-emerald-600" : "text-neutral-500 hover:text-neutral-700"
              }`}
            >
              {item.icon}
              <span className="text-[11px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}
