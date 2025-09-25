import useSWR from "swr";
import type { Product } from "@/lib/types";
import { fetchProducts } from "@/services/products";
export function useProducts() {
  const { data, error, isLoading, mutate } = useSWR<Product[]>("/products", fetchProducts, { revalidateOnFocus: false });
  return { products: data ?? [], isLoading, error, refresh: mutate };
}
