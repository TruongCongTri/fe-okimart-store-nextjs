"use client";
import { useEffect, useRef, useState } from "react";
import ImageWithFallback from "./ImageWithFallback";

export default function HoverImageStrip({
  images,
  alt,
  intervalMs = 1400,
}: {
  images: string[];
  alt: string;
  intervalMs?: number;
}) {
  const [idx, setIdx] = useState(0);
  const hoverRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // start auto-advance on hover
  const start = () => {
    if (timerRef.current || images.length <= 1) return;
    hoverRef.current = true;
    timerRef.current = setInterval(() => {
      setIdx((n) => (n + 1) % images.length);
    }, intervalMs);
  };
  const stop = () => {
    hoverRef.current = false;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-t-2xl"
      onMouseEnter={start}
      onMouseLeave={stop}
      onTouchStart={start} // optional: let touch also advance
      onTouchEnd={stop}
    >
      <div
        className="flex h-full w-full"
        style={{
          width: `${images.length * 100}%`,
          transform: `translateX(-${idx * (100 / images.length)}%)`,
          transition: "transform 450ms ease",
        }}
      >
        {images.map((src, i) => (
          <div
            key={i}
            className="relative h-full"
            style={{ width: `${100 / images.length}%` }}
          >
            <ImageWithFallback
              src={src}
              alt={alt}
              fill
              sizes="33vw"
              className="object-cover rounded-t-2xl"
              placeholder="blur"
              blurDataURL="data:image/svg+xml;base64,PHN2ZyB...."
              priority={i === 0}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
