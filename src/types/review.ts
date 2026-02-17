// =============================================================================
// Review-related types for display, creation, and aggregation
// =============================================================================

import type { Review, ReviewStatus, Profile, VendorProfile } from "./database";

// -----------------------------------------------------------------------------
// Form / input types
// -----------------------------------------------------------------------------

/** Payload sent when a couple submits a new review */
export interface CreateReviewInput {
  vendor_id: string;
  overall_rating: number;
  quality_rating?: number | null;
  value_rating?: number | null;
  communication_rating?: number | null;
  title?: string | null;
  body: string;
  wedding_date?: string | null;
  wedding_city?: string | null;
  wedding_type?: string | null;
  amount_paid_cents?: number | null;
}

/** Payload sent when a vendor replies to a review */
export interface VendorReviewResponseInput {
  review_id: string;
  vendor_response: string;
}

// -----------------------------------------------------------------------------
// Display types
// -----------------------------------------------------------------------------

/** Review with the author's profile info for rendering in UI */
export interface ReviewWithAuthor extends Review {
  author: Pick<Profile, "id" | "full_name" | "avatar_url">;
}

/** Review shown on the vendor dashboard, with couple context */
export interface ReviewForVendorDashboard extends Review {
  author: Pick<Profile, "id" | "full_name" | "avatar_url">;
}

/** Review shown on the couple dashboard, with vendor context */
export interface ReviewForCoupleDashboard extends Review {
  vendor: Pick<VendorProfile, "id" | "business_name" | "slug" | "city" | "state">;
}

// -----------------------------------------------------------------------------
// Aggregation / stats
// -----------------------------------------------------------------------------

/** Aggregate rating breakdown for a vendor's review section */
export interface ReviewAggregation {
  totalReviews: number;
  averageOverall: number;
  averageQuality: number | null;
  averageValue: number | null;
  averageCommunication: number | null;
  /** Count of reviews per star rating: index 0 = 1 star, index 4 = 5 stars */
  distribution: [number, number, number, number, number];
}

/** Individual rating dimension for breakdown display */
export interface RatingDimension {
  label: string;
  key: "overall_rating" | "quality_rating" | "value_rating" | "communication_rating";
  value: number | null;
}

// -----------------------------------------------------------------------------
// Status helpers
// -----------------------------------------------------------------------------

/** Human-readable labels for review statuses */
export const REVIEW_STATUS_LABELS: Record<ReviewStatus, string> = {
  pending: "Pending Review",
  approved: "Approved",
  rejected: "Rejected",
  flagged: "Flagged",
};

/** Color variants for review status badges */
export const REVIEW_STATUS_COLORS: Record<ReviewStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  flagged: "bg-orange-100 text-orange-800",
};

// -----------------------------------------------------------------------------
// Sorting & filtering
// -----------------------------------------------------------------------------

/** Sort options for the review list */
export type ReviewSortOption =
  | "newest"
  | "oldest"
  | "highest_rated"
  | "lowest_rated"
  | "most_helpful";

export interface ReviewSortOptionItem {
  label: string;
  value: ReviewSortOption;
}

export const REVIEW_SORT_OPTIONS: ReviewSortOptionItem[] = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
  { label: "Highest Rated", value: "highest_rated" },
  { label: "Lowest Rated", value: "lowest_rated" },
];

/** Filter params for listing reviews */
export interface ReviewFilterParams {
  vendorId?: string;
  authorId?: string;
  minRating?: number;
  maxRating?: number;
  weddingType?: string;
  status?: ReviewStatus;
  sort?: ReviewSortOption;
  page?: number;
  pageSize?: number;
}

/** Paginated review result */
export interface ReviewSearchResult {
  data: ReviewWithAuthor[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}
