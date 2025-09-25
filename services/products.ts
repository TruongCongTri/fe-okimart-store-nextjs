import { api } from "@/lib/api";
import type { Product } from "@/lib/types";
export function fetchProducts() { return api<Product[]>("/products"); }
