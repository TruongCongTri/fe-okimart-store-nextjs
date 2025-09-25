import useSWR from "swr";
import type { SmartBadgeItem } from "@/lib/types";
import { fetchSmartListBadges } from "@/services/smartList";
export function useSmartListBadges() {
  const { data, error, isLoading } = useSWR<SmartBadgeItem[]>("/smart-list/badges", fetchSmartListBadges, { revalidateOnFocus: false });
  return { badges: data ?? [], isLoading, error };
}
