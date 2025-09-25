import { api } from "@/lib/api";
import { StoreInfo, StoreRating, StoreStatus } from "@/lib/types";

export const fetchStoreInfo = () => api<StoreInfo>("/store/info");
export const fetchStoreStatus = () => api<StoreStatus>("/store/status");
export const fetchStoreRating = () => api<StoreRating>("/store/rating");
