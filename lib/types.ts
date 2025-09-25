export type Category = "produce" | "meat" | "essentials";
export interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
  emoji?: string;
  category: Category;
  inStock: boolean;
  gallery?: string[];
}

export interface StoreInfo {
  name: string;
  address: string;
  logoEmoji?: string;
  logoUrl?: string;
}

export interface StoreStatus {
  inStock: boolean;
  updatedAt: string;
}
export interface StoreRating {
  rating: number;
  count: number;
}

export type IconSource =
  | { kind: "emoji"; value: string }
  | { kind: "lucide"; name: string } // e.g., "Droplet", "Milk"
  | { kind: "image"; src: string; alt?: string };

export interface SmartBadgeItem {
  id: string;
  label: string;
  icon: IconSource;
  href?: string;
}