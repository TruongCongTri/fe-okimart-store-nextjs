"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
export default function SmartCTAButton({ href = "#", children }: { href?: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-white/60"
    >
      {children} <ChevronRight className="h-4 w-4" />
    </Link>
  );
}