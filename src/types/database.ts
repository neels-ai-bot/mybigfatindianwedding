// =============================================================================
// Database Types - mirrors the Supabase schema exactly
// =============================================================================

/** User role within the platform */
export type UserRole = "couple" | "vendor" | "admin";

/** Vendor subscription tier */
export type SubscriptionTier = "free" | "basic" | "premium" | "elite";

/** Pricing model for vendor packages */
export type PriceType = "fixed" | "starting_at" | "per_hour" | "per_plate" | "custom";

/** Review moderation status */
export type ReviewStatus = "pending" | "approved" | "rejected" | "flagged";

/** Quote request lifecycle status */
export type QuoteRequestStatus = "open" | "closed" | "expired" | "hired";

/** Quote response lifecycle status */
export type QuoteResponseStatus = "sent" | "viewed" | "accepted" | "declined" | "expired";

/** Subscription billing status */
export type SubscriptionStatus = "active" | "canceled" | "past_due" | "trialing";

// -----------------------------------------------------------------------------
// Core tables
// -----------------------------------------------------------------------------

/** public.profiles - extends Supabase auth.users */
export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

/** public.vendor_categories */
export interface VendorCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  sort_order: number;
  created_at: string;
}

/** public.sub_cultures */
export interface SubCulture {
  id: string;
  name: string;
  slug: string;
  region: string | null;
  created_at: string;
}

// -----------------------------------------------------------------------------
// Vendor tables
// -----------------------------------------------------------------------------

/** public.vendor_profiles */
export interface VendorProfile {
  id: string;
  user_id: string;
  business_name: string;
  slug: string;
  description: string | null;
  short_description: string | null;
  city: string;
  state: string;
  zip_code: string | null;
  service_radius_miles: number;
  business_email: string | null;
  business_phone: string | null;
  website_url: string | null;
  instagram_url: string | null;
  price_range_min: number | null;
  price_range_max: number | null;
  pricing_note: string | null;
  is_verified: boolean;
  is_featured: boolean;
  is_active: boolean;
  avg_rating: number;
  review_count: number;
  response_time_hrs: number | null;
  subscription_tier: SubscriptionTier;
  created_at: string;
  updated_at: string;
}

/** public.portfolio_images */
export interface PortfolioImage {
  id: string;
  vendor_id: string;
  image_url: string;
  caption: string | null;
  sort_order: number;
  created_at: string;
}

/** public.vendor_pricing */
export interface VendorPricing {
  id: string;
  vendor_id: string;
  package_name: string;
  description: string | null;
  price_cents: number;
  price_type: PriceType;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
}

// -----------------------------------------------------------------------------
// Join / map tables
// -----------------------------------------------------------------------------

/** public.vendor_category_map */
export interface VendorCategoryMap {
  vendor_id: string;
  category_id: string;
}

/** public.vendor_subculture_map */
export interface VendorSubcultureMap {
  vendor_id: string;
  subculture_id: string;
}

// -----------------------------------------------------------------------------
// Reviews
// -----------------------------------------------------------------------------

/** public.reviews */
export interface Review {
  id: string;
  vendor_id: string;
  author_id: string;
  overall_rating: number;
  quality_rating: number | null;
  value_rating: number | null;
  communication_rating: number | null;
  title: string | null;
  body: string;
  wedding_date: string | null;
  wedding_city: string | null;
  wedding_type: string | null;
  amount_paid_cents: number | null;
  is_verified: boolean;
  status: ReviewStatus;
  vendor_response: string | null;
  vendor_responded_at: string | null;
  created_at: string;
  updated_at: string;
}

// -----------------------------------------------------------------------------
// Couples, quotes & saved vendors
// -----------------------------------------------------------------------------

/** public.couple_profiles */
export interface CoupleProfile {
  id: string;
  user_id: string;
  partner1_name: string | null;
  partner2_name: string | null;
  wedding_date: string | null;
  wedding_city: string | null;
  wedding_state: string | null;
  guest_count: number | null;
  wedding_type: string | null;
  total_budget_cents: number | null;
  created_at: string;
  updated_at: string;
}

/** public.quote_requests */
export interface QuoteRequest {
  id: string;
  couple_id: string;
  category_id: string;
  event_date: string | null;
  event_city: string;
  event_state: string;
  guest_count: number | null;
  event_type: string | null;
  wedding_type: string | null;
  description: string;
  budget_min_cents: number | null;
  budget_max_cents: number | null;
  status: QuoteRequestStatus;
  expires_at: string | null;
  created_at: string;
  updated_at: string;
}

/** public.quote_responses */
export interface QuoteResponse {
  id: string;
  quote_request_id: string;
  vendor_id: string;
  message: string;
  price_cents: number;
  price_note: string | null;
  estimated_delivery: string | null;
  status: QuoteResponseStatus;
  lead_fee_cents: number | null;
  lead_paid: boolean;
  created_at: string;
  updated_at: string;
}

/** public.saved_vendors */
export interface SavedVendor {
  couple_id: string;
  vendor_id: string;
  created_at: string;
}

// -----------------------------------------------------------------------------
// Budget
// -----------------------------------------------------------------------------

/** public.budget_items */
export interface BudgetItem {
  id: string;
  couple_id: string;
  category_id: string | null;
  item_name: string;
  estimated_cents: number;
  actual_cents: number | null;
  is_paid: boolean;
  notes: string | null;
  vendor_id: string | null;
  created_at: string;
  updated_at: string;
}

/** public.budget_templates */
export interface BudgetTemplate {
  id: string;
  name: string;
  wedding_type: string;
  guest_count: number;
  total_budget_cents: number;
  created_at: string;
}

/** public.budget_template_items */
export interface BudgetTemplateItem {
  id: string;
  template_id: string;
  category_id: string | null;
  item_name: string;
  percentage: number | null;
  amount_cents: number;
  notes: string | null;
  sort_order: number;
}

// -----------------------------------------------------------------------------
// Subscriptions & blog
// -----------------------------------------------------------------------------

/** public.vendor_subscriptions */
export interface VendorSubscription {
  id: string;
  vendor_id: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  current_period_start: string | null;
  current_period_end: string | null;
  created_at: string;
  updated_at: string;
}

/** public.blog_posts */
export interface BlogPost {
  id: string;
  author_id: string | null;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  category: string | null;
  tags: string[] | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

/** public.vendor_page_views */
export interface VendorPageView {
  id: string;
  vendor_id: string;
  viewer_id: string | null;
  created_at: string;
}

// -----------------------------------------------------------------------------
// Composite / joined types
// -----------------------------------------------------------------------------

/** Vendor profile with all related data pre-loaded (used on detail pages & cards) */
export type VendorWithDetails = VendorProfile & {
  categories: VendorCategory[];
  sub_cultures: SubCulture[];
  portfolio_images: PortfolioImage[];
  pricing: VendorPricing[];
  reviews?: Review[];
  profile?: Profile;
};

/** Review with the author's profile attached */
export type ReviewWithAuthor = Review & {
  author: Pick<Profile, "id" | "full_name" | "avatar_url">;
};

/** Quote request with the associated category and couple info */
export type QuoteRequestWithDetails = QuoteRequest & {
  category: VendorCategory;
  couple: CoupleProfile;
  responses_count?: number;
};

/** Quote response with vendor info attached */
export type QuoteResponseWithVendor = QuoteResponse & {
  vendor: Pick<VendorProfile, "id" | "business_name" | "slug" | "avg_rating" | "review_count" | "city" | "state">;
};

/** Budget item with optional vendor and category names resolved */
export type BudgetItemWithDetails = BudgetItem & {
  category?: Pick<VendorCategory, "id" | "name" | "slug"> | null;
  vendor?: Pick<VendorProfile, "id" | "business_name" | "slug"> | null;
};
