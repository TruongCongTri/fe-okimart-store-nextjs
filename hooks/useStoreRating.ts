import useSWR from "swr";
import { fetchStoreRating } from "@/services/store";
export function useStoreRating() {
  const { data, error, isLoading } = useSWR("/store/rating", fetchStoreRating, { refreshInterval: 15000 });
  return { rating: data, isLoading, error };
}
