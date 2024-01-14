// "use client";
import Link from "next/link";
import Image from "next/image";
import * as Icons from "lucide-react";
import type { SmartBadgeItem, IconSource } from "@/lib/types";
import { LucideIcon } from "lucide-react";

function getLucide(name: string): LucideIcon {
  const mod = (Icons as unknown) as Record<string, LucideIcon>;
  return mod[name] ?? Icons.Circle;
}

function RenderIcon({ icon }: { icon: IconSource }) {
  if (icon.kind === "emoji") return <span className="text-base leading-none">{icon.value}</span>;
  if (icon.kind === "image") {
    return (
      <span className="relative inline-block h-3.5 w-3.5 overflow-hidden rounded">
        <Image src={icon.src} alt={icon.alt ?? ""} fill sizes="14px" className="object-contain" />
      </span>
    );
  }
  // lucide dynamic lookup: supports any icon export by name
  const LucideIcon = getLucide(icon.name);
  return <LucideIcon className="h-3.5 w-3.5" />;
}

export default function SmartBadge({ item }: { item: SmartBadgeItem }) {
  const inner = (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
      <RenderIcon icon={item.icon} /> {item.label}
    </span>
  );
  return item.href ? (
    <Link href={item.href} className="rounded-full focus:outline-none focus:ring-2 focus:ring-white/60">{inner}</Link>
  ) : (
    inner
  );
}
   