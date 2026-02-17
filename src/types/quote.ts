// =============================================================================
// Quote-related types for request / response flows
// =============================================================================

import type {
  QuoteRequest,
  QuoteResponse,
  QuoteRequestStatus,
  QuoteResponseStatus,
  VendorCategory,
  VendorProfile,
  CoupleProfile,
} from "./database";

// -----------------------------------------------------------------------------
// Form / input types
// -----------------------------------------------------------------------------

/** Payload sent when a couple creates a new quote request */
export interface CreateQuoteRequestInput {
  category_id: string;
  event_date?: string | null;
  event_city: string;
  event_state: string;
  guest_count?: number | null;
  event_type?: string | null;
  wedding_type?: string | null;
  description: string;
  budget_min_cents?: number | null;
  budget_max_cents?: number | null;
}

/** Payload sent when a vendor responds to a quote request */
export interface CreateQuoteResponseInput {
  quote_request_id: string;
  message: string;
  price_cents: number;
  price_note?: string | null;
  estimated_delivery?: string | null;
}

// -----------------------------------------------------------------------------
// Enriched display types
// -----------------------------------------------------------------------------

/** Quote request with category info and response count for list views */
export interface QuoteRequestListItem extends QuoteRequest {
  category: Pick<VendorCategory, "id" | "name" | "slug" | "icon">;
  responses_count: number;
}

/** Full detail view of a quote request, including all responses */
export interface QuoteRequestDetail extends QuoteRequest {
  category: VendorCategory;
  couple: CoupleProfile;
  responses: QuoteResponseWithVendorSummary[];
}

/** Quote response enriched with vendor summary for display to couples */
export interface QuoteResponseWithVendorSummary extends QuoteResponse {
  vendor: Pick<
    VendorProfile,
    | "id"
    | "business_name"
    | "slug"
    | "city"
    | "state"
    | "avg_rating"
    | "review_count"
    | "is_verified"
    | "subscription_tier"
  >;
}

/** Quote response with full request context, shown on the vendor dashboard */
export interface QuoteResponseForVendor extends QuoteResponse {
  quote_request: QuoteRequest & {
    category: Pick<VendorCategory, "id" | "name" | "slug">;
  };
}

// -----------------------------------------------------------------------------
// Status helpers
// -----------------------------------------------------------------------------

/** Human-readable labels for quote request statuses */
export const QUOTE_REQUEST_STATUS_LABELS: Record<QuoteRequestStatus, string> = {
  open: "Open",
  closed: "Closed",
  expired: "Expired",
  hired: "Hired",
};

/** Color variants for status badges */
export const QUOTE_REQUEST_STATUS_COLORS: Record<QuoteRequestStatus, string> = {
  open: "bg-green-100 text-green-800",
  closed: "bg-gray-100 text-gray-800",
  expired: "bg-yellow-100 text-yellow-800",
  hired: "bg-blue-100 text-blue-800",
};

/** Human-readable labels for quote response statuses */
export const QUOTE_RESPONSE_STATUS_LABELS: Record<QuoteResponseStatus, string> = {
  sent: "Sent",
  viewed: "Viewed",
  accepted: "Accepted",
  declined: "Declined",
  expired: "Expired",
};

/** Color variants for response status badges */
export const QUOTE_RESPONSE_STATUS_COLORS: Record<QuoteResponseStatus, string> = {
  sent: "bg-blue-100 text-blue-800",
  viewed: "bg-purple-100 text-purple-800",
  accepted: "bg-green-100 text-green-800",
  declined: "bg-red-100 text-red-800",
  expired: "bg-yellow-100 text-yellow-800",
};

// -----------------------------------------------------------------------------
// Dashboard aggregates
// -----------------------------------------------------------------------------

/** Summary stats for the vendor quote dashboard */
export interface VendorQuoteStats {
  totalReceived: number;
  totalResponded: number;
  totalAccepted: number;
  responseRate: number;
  acceptanceRate: number;
  avgResponseTimeMins: number;
}

/** Summary stats for the couple quote dashboard */
export interface CoupleQuoteStats {
  totalSent: number;
  totalOpen: number;
  totalResponsesReceived: number;
  totalHired: number;
}
