import "server-only";
import { getBaseUrl } from "./getBaseUrl";
import { Product, SmartBadgeItem } from "@/lib/types";

// live-ish cache for lists
export async function getProducts(): Promise<Product[]> {
  const base = await getBaseUrl();
  const res = await fetch(new URL("/mock-api/products", base), {
    next: { revalidate: 60 }, 
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getStoreInfo() {
  const base = await getBaseUrl();
  const res = await fetch(new URL("/mock-api/store/info", base), {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch store info");
  return res.json() as Promise<import("@/lib/types").StoreInfo>;
}

export async function getStoreStatus() {
  const base = await getBaseUrl();
  const res = await fetch(new URL("/mock-api/store/status", base), {
    next: { revalidate: 10 }, 
  });
  if (!res.ok) throw new Error("Failed to fetch store status");
  return res.json() as Promise<{ inStock: boolean; updatedAt: string }>;
}

export async function getStoreRating() {
  const base = await getBaseUrl();
  const res = await fetch(new URL("/mock-api/store/rating", base), {
    next: { revalidate: 15 },
  });
  if (!res.ok) throw new Error("Failed to fetch rating");
  return res.json() as Promise<{ rating: number; count: number }>;
}

export async function getSmartListBadges(): Promise<SmartBadgeItem[]> {
  const base = await getBaseUrl(); 
  const res = await fetch(new URL("/mock-api/smart-list/badges", base), {
    next: { revalidate: 300 }, 
  });
  if (!res.ok) throw new Error("Failed to fetch smart list badges");
  return res.json();
}