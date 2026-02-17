// =============================================================================
// Vendor-specific types used for search, filtering, and display
// =============================================================================

import type { VendorWithDetails } from "./database";

// -----------------------------------------------------------------------------
// Search & filtering
// -----------------------------------------------------------------------------

/** Sort options exposed in the vendor search UI */
export type VendorSortOption =
  | "relevance"
  | "rating_desc"
  | "rating_asc"
  | "price_asc"
  | "price_desc"
  | "reviews_desc"
  | "newest"
  | "name_asc";

/** Parameters accepted by the vendor search endpoint / hook */
export interface VendorSearchParams {
  /** Category slug to filter by */
  category?: string;
  /** Sub-culture slug to filter by */
  subculture?: string;
  /** City name filter */
  city?: string;
  /** US state abbreviation or full name */
  state?: string;
  /** Minimum price (in cents) for price_range_min */
  minPrice?: number;
  /** Maximum price (in cents) for price_range_max */
  maxPrice?: number;
  /** Minimum average rating (1-5) */
  minRating?: number;
  /** Sort order */
  sort?: VendorSortOption;
  /** Page number (1-indexed) */
  page?: number;
  /** Number of results per page */
  pageSize?: number;
  /** Free-text search query */
  query?: string;
}

/** Paginated search result returned by the vendor search endpoint */
export interface VendorSearchResult {
  data: VendorWithDetails[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}

// -----------------------------------------------------------------------------
// UI display helpers
// -----------------------------------------------------------------------------

/** Label + value pair for the sort dropdown */
export interface VendorSortOptionItem {
  label: string;
  value: VendorSortOption;
}

/** All available sort options for the UI */
export const VENDOR_SORT_OPTIONS: VendorSortOptionItem[] = [
  { label: "Most Relevant", value: "relevance" },
  { label: "Highest Rated", value: "rating_desc" },
  { label: "Lowest Rated", value: "rating_asc" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Most Reviews", value: "reviews_desc" },
  { label: "Newest", value: "newest" },
  { label: "Name: A-Z", value: "name_asc" },
];

/** Price range bucket for quick-filter UI */
export interface PriceRangeBucket {
  label: string;
  minCents: number;
  maxCents: number;
}

export const PRICE_RANGE_BUCKETS: PriceRangeBucket[] = [
  { label: "Under $1,000", minCents: 0, maxCents: 100_000 },
  { label: "$1,000 - $3,000", minCents: 100_000, maxCents: 300_000 },
  { label: "$3,000 - $5,000", minCents: 300_000, maxCents: 500_000 },
  { label: "$5,000 - $10,000", minCents: 500_000, maxCents: 1_000_000 },
  { label: "$10,000 - $25,000", minCents: 1_000_000, maxCents: 2_500_000 },
  { label: "$25,000+", minCents: 2_500_000, maxCents: Number.MAX_SAFE_INTEGER },
];

/** Rating filter bucket for quick-filter UI */
export interface RatingBucket {
  label: string;
  minRating: number;
}

export const RATING_BUCKETS: RatingBucket[] = [
  { label: "4.5+ stars", minRating: 4.5 },
  { label: "4+ stars", minRating: 4 },
  { label: "3.5+ stars", minRating: 3.5 },
  { label: "3+ stars", minRating: 3 },
];

/** Shape of query string params serialized to the URL for vendor search */
export type VendorSearchQueryString = {
  [K in keyof VendorSearchParams]?: string;
};
