import { NextRequest, NextResponse } from "next/server";

// =============================================================================
// GET /api/vendors/search
//
// Accepts query params for vendor search and filtering.
// Currently returns static sample data. Replace the body of the handler with
// Supabase queries once the database is connected.
// =============================================================================

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface VendorSearchParams {
  /** Free-text search */
  query?: string;
  /** Category slug */
  category?: string;
  /** Sub-culture slug */
  subculture?: string;
  /** City name */
  city?: string;
  /** US state abbreviation */
  state?: string;
  /** Minimum price in cents */
  minPrice?: number;
  /** Maximum price in cents */
  maxPrice?: number;
  /** Minimum average rating (1-5) */
  minRating?: number;
  /** Sort field */
  sort?: string;
  /** Page number (1-indexed) */
  page?: number;
  /** Results per page */
  pageSize?: number;
}

interface VendorSearchResultItem {
  id: string;
  business_name: string;
  slug: string;
  short_description: string | null;
  city: string;
  state: string;
  avg_rating: number;
  review_count: number;
  price_range_min: number | null;
  price_range_max: number | null;
  is_verified: boolean;
  is_featured: boolean;
  categories: { name: string; slug: string }[];
  sub_cultures: { name: string; slug: string }[];
}

interface VendorSearchResponse {
  data: VendorSearchResultItem[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const sampleVendors: VendorSearchResultItem[] = [
  {
    id: "v-001",
    business_name: "Regal Moments Photography",
    slug: "regal-moments-photography",
    short_description:
      "Award-winning South Asian wedding photography & cinematography.",
    city: "Edison",
    state: "NJ",
    avg_rating: 4.9,
    review_count: 127,
    price_range_min: 350_000,
    price_range_max: 800_000,
    is_verified: true,
    is_featured: true,
    categories: [{ name: "Photography & Videography", slug: "photography" }],
    sub_cultures: [
      { name: "Punjabi", slug: "punjabi" },
      { name: "Gujarati", slug: "gujarati" },
    ],
  },
  {
    id: "v-002",
    business_name: "Saffron & Spice Catering",
    slug: "saffron-spice-catering",
    short_description:
      "Authentic multi-regional Indian cuisine for weddings of any size.",
    city: "Houston",
    state: "TX",
    avg_rating: 4.7,
    review_count: 89,
    price_range_min: 4_500,
    price_range_max: 12_000,
    is_verified: true,
    is_featured: false,
    categories: [{ name: "Catering & Food", slug: "catering" }],
    sub_cultures: [
      { name: "Gujarati", slug: "gujarati" },
      { name: "Rajasthani", slug: "rajasthani" },
    ],
  },
  {
    id: "v-003",
    business_name: "Dulhan Dreams Bridal Studio",
    slug: "dulhan-dreams-bridal",
    short_description:
      "Premier bridal makeup, hair, and styling for every tradition.",
    city: "Jersey City",
    state: "NJ",
    avg_rating: 4.8,
    review_count: 214,
    price_range_min: 80_000,
    price_range_max: 250_000,
    is_verified: true,
    is_featured: true,
    categories: [{ name: "Bridal Makeup & Hair", slug: "bridal-makeup" }],
    sub_cultures: [
      { name: "Pakistani", slug: "pakistani" },
      { name: "Bengali", slug: "bengali" },
    ],
  },
  {
    id: "v-005",
    business_name: "DJ Vik Entertainment",
    slug: "dj-vik-entertainment",
    short_description:
      "High-energy DJ, MC, and live dhol for sangeets and receptions.",
    city: "Dallas",
    state: "TX",
    avg_rating: 4.9,
    review_count: 178,
    price_range_min: 150_000,
    price_range_max: 400_000,
    is_verified: true,
    is_featured: true,
    categories: [{ name: "DJ & Music", slug: "dj-music" }],
    sub_cultures: [{ name: "Punjabi", slug: "punjabi" }],
  },
];

// ---------------------------------------------------------------------------
// Helper: parse a numeric query param
// ---------------------------------------------------------------------------

function parseNumber(value: string | null): number | undefined {
  if (!value) return undefined;
  const num = Number(value);
  return Number.isFinite(num) ? num : undefined;
}

// ---------------------------------------------------------------------------
// GET handler
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  // Parse all accepted query parameters
  const params: VendorSearchParams = {
    query: searchParams.get("query") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    subculture: searchParams.get("subculture") ?? undefined,
    city: searchParams.get("city") ?? undefined,
    state: searchParams.get("state") ?? undefined,
    minPrice: parseNumber(searchParams.get("minPrice")),
    maxPrice: parseNumber(searchParams.get("maxPrice")),
    minRating: parseNumber(searchParams.get("minRating")),
    sort: searchParams.get("sort") ?? undefined,
    page: parseNumber(searchParams.get("page")) ?? 1,
    pageSize: parseNumber(searchParams.get("pageSize")) ?? 12,
  };

  // ---------------------------------------------------------------------------
  // TODO: Replace the logic below with actual Supabase queries.
  //
  // Example Supabase implementation:
  //
  //   const supabase = createServerClient();
  //   let query = supabase
  //     .from("vendor_profiles")
  //     .select(`
  //       *,
  //       categories:vendor_category_map(category:vendor_categories(*)),
  //       sub_cultures:vendor_subculture_map(subculture:sub_cultures(*)),
  //       portfolio_images(image_url, caption)
  //     `, { count: "exact" })
  //     .eq("is_active", true);
  //
  //   if (params.query) {
  //     query = query.or(
  //       `business_name.ilike.%${params.query}%,` +
  //       `short_description.ilike.%${params.query}%`
  //     );
  //   }
  //   if (params.category) {
  //     query = query.eq("categories.category.slug", params.category);
  //   }
  //   if (params.minPrice) {
  //     query = query.gte("price_range_min", params.minPrice);
  //   }
  //   if (params.maxPrice) {
  //     query = query.lte("price_range_max", params.maxPrice);
  //   }
  //   if (params.minRating) {
  //     query = query.gte("avg_rating", params.minRating);
  //   }
  //   // ... sorting, pagination with .range(), etc.
  //
  //   const { data, count, error } = await query;
  // ---------------------------------------------------------------------------

  // In-memory filtering of sample data
  let filtered = [...sampleVendors];

  if (params.query) {
    const q = params.query.toLowerCase();
    filtered = filtered.filter(
      (v) =>
        v.business_name.toLowerCase().includes(q) ||
        v.short_description?.toLowerCase().includes(q) ||
        v.city.toLowerCase().includes(q)
    );
  }

  if (params.category) {
    filtered = filtered.filter((v) =>
      v.categories.some((c) => c.slug === params.category)
    );
  }

  if (params.subculture) {
    filtered = filtered.filter((v) =>
      v.sub_cultures.some((s) => s.slug === params.subculture)
    );
  }

  if (params.city) {
    const c = params.city.toLowerCase();
    filtered = filtered.filter((v) => v.city.toLowerCase().includes(c));
  }

  if (params.state) {
    const s = params.state.toUpperCase();
    filtered = filtered.filter((v) => v.state.toUpperCase() === s);
  }

  if (params.minRating) {
    filtered = filtered.filter((v) => v.avg_rating >= params.minRating!);
  }

  // Pagination
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, params.pageSize ?? 12));
  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const paged = filtered.slice(start, start + pageSize);

  const response: VendorSearchResponse = {
    data: paged,
    pagination: {
      total,
      page,
      pageSize,
      totalPages,
    },
  };

  return NextResponse.json(response);
}
