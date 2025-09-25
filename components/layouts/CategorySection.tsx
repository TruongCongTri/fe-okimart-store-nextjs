"use client";
import React, { useMemo, useRef, useState } from "react";
import ScrollButton from "../buttons/ScrollButton";
import Link from "next/link";

type Size = "sm" | "lg";

interface CategorySectionProps {
  title: string;
  size?: Size;
  maxShow?: number;
  viewMoreHref?: string;
  count?: number;            // total items (used to decide "View more")
  children: React.ReactNode; // rendered item cards 
}

export default function CategorySection({
  title, size = "sm", maxShow = 10, viewMoreHref = "#", count, children
}: CategorySectionProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [drag, setDrag] = useState({ active: false, startX: 0, scrollLeft: 0 });

  const gap = 12;
  const cardWidth = size === "lg" ? 182 : 118;
  const step = cardWidth + gap;

  const childArray = useMemo(() => React.Children.toArray(children), [children]);
  const hasMore = typeof count === "number" ? count >= childArray.length : childArray.length >= maxShow;

  function onPrev() { scrollerRef.current?.scrollBy({ left: -step, behavior: "smooth" }); }
  function onNext() { scrollerRef.current?.scrollBy({ left: step, behavior: "smooth" }); }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const el = scrollerRef.current; if (!el) return;
    el.setPointerCapture(e.pointerId);
    setDrag({ active: true, startX: e.clientX, scrollLeft: el.scrollLeft });
  }
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!drag.active) return; const el = scrollerRef.current; if (!el) return;
    const dx = e.clientX - drag.startX; el.scrollLeft = drag.scrollLeft - dx;
  }
  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const el = scrollerRef.current; if (!el) return;
    setDrag((d) => ({ ...d, active: false }));
    el.releasePointerCapture(e.pointerId);
  }

  return (
    <section className="px-4 pt-5 mb-2">
      <div className="mb-3 flex items-center justify-between">
        <Link className="text-xl font-semibold hover:text-emerald-700" href={viewMoreHref}>{title}</Link>
        <div className="flex items-center gap-2">
          <ScrollButton direction="left" onClick={onPrev} />
          <ScrollButton direction="right" onClick={onNext} />
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar relative -mx-4 overflow-x-auto px-4"
        style={{ scrollBehavior: "smooth" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="flex gap-3">
          {childArray.map((node, i) => (
            <div key={i} className="shrink-0" style={{ width: cardWidth }}>
              {node}
            </div>
          ))}
          {hasMore && (
            <a
              href={viewMoreHref}
              className="shrink-0 flex items-center justify-end pr-4 rounded-2xl text-right text-sm text-emerald-700 hover:underline"
              style={{ width: cardWidth }}
            >
              View more
            </a>
          )}
        </div>
      </div>
    </section>
  );
}