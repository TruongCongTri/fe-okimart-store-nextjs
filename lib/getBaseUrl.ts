// lib/getBaseUrl.ts
import "server-only";
import { headers } from "next/headers";

/** Resolve an absolute origin for server-side fetches. */
export async function getBaseUrl(): Promise<string> {
  try {
    const h = await (headers() as unknown as Promise<Headers>);
    const proto = h.get("x-forwarded-proto") ?? "http";
    const host  = h.get("x-forwarded-host") ?? h.get("host");
    if (host) return `${proto}://${host}`;
  } catch {
    // no-op: fall back to env below
  }

  if (process.env.NEXT_PUBLIC_APP_URL) return process.env.NEXT_PUBLIC_APP_URL; // e.g. https://your-domain.com
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;     // auto on Vercel
  return "http://localhost:3000"; // dev fallback
}
