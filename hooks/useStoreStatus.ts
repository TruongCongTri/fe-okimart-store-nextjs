import useSWR from "swr";
import { fetchStoreStatus } from "@/services/store";
export function useStoreStatus() {
  const { data, error, isLoading } = useSWR("/store/status", fetchStoreStatus, { refreshInterval: 10000 });
  return { status: data, isLoading, error };
}