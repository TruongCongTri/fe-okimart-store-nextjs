import useSWR from "swr";
import { fetchStoreInfo } from "@/services/store";
export function useStoreInfo() {
  const { data, error, isLoading } = useSWR("/store/info", fetchStoreInfo, { revalidateOnFocus: false });
  return { store: data, isLoading, error };
}