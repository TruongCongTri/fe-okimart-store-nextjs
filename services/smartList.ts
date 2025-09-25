import { api } from "@/lib/api";
import type { SmartBadgeItem } from "@/lib/types";
export const fetchSmartListBadges = () => api<SmartBadgeItem[]>("/smart-list/badges");
