import type { StoreInfo, StoreRating, StoreStatus } from "@/lib/types";
const storeInfo: StoreInfo = {
  name: "Oki Mart",
  address: "16-7 Jungangsijang-ro",
  // logoEmoji: "⚡", // optional; use if you prefer an emoji logo elsewhere
};
export default storeInfo;

export const storeStatus: StoreStatus = {
  inStock: true,
  updatedAt: new Date().toISOString(),
};

export const storeRating: StoreRating = {
  rating: 4.6,
  count: 1234,
};
