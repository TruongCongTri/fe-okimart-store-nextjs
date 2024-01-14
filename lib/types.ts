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


// types/api.ts

export type Pagination = {
  current_page: number;
  per_page: number;
  total: number;
  total_page: number;
};

export type Meta = {
  success: boolean;
  message?: string;
  status?: number; // HTTP status code
  code?: string;   // Custom error code (e.g., "NETWORK_ERROR", "VALIDATION_FAILED")
  pagination?: Pagination;
};

export type SuccessApiResponse<T> = {
  data: T | null;
  meta: Meta;
  error?: never; // Ensures 'error' doesn't exist on success
};

export type ErrorApiResponse = {
  error: {
    meta: Meta;
  };
  data?: never; // Ensures 'data' doesn't exist on error
  meta?: never;
};

// export type ApiResponse<T> =
//   | { data: T; meta: Meta }
//   | { error: { meta: Meta } };

export type ApiResponse<T> =
  | SuccessApiResponse<T>
  | ErrorApiResponse;