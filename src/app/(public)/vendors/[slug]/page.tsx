import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Star,
  Clock,
  Globe,
  Phone,
  Mail,
  Instagram,
  ShieldCheck,
  MessageSquareQuote,
  CheckCircle,
  Image as ImageIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { StarRating } from "@/components/shared/star-rating";
import { PriceDisplay } from "@/components/shared/price-display";

// ---------------------------------------------------------------------------
// Sample vendor data (replace with Supabase fetch once connected)
// ---------------------------------------------------------------------------

const sampleVendor = {
  id: "v-001",
  business_name: "Regal Moments Photography",
  slug: "regal-moments-photography",
  description: `Regal Moments Photography is an award-winning South Asian wedding photography and cinematography studio based in Edison, New Jersey. With over 12 years of experience capturing Hindu, Sikh, Muslim, and fusion weddings, our team understands the cultural nuances, rituals, and emotions that make every celebration unique.

We blend photojournalistic storytelling with a modern editorial aesthetic. From the intimate mehndi ceremony to the grand baraat procession, we ensure every fleeting moment is preserved in stunning detail.

Our team of 6 photographers and 3 cinematographers has covered over 500 South Asian weddings across the tri-state area, California, Texas, and destination events in India, Mexico, and the Caribbean.`,
  short_description:
    "Award-winning South Asian wedding photography & cinematography. Capturing timeless moments with a modern editorial style.",
  city: "Edison",
  state: "NJ",
  zip_code: "08817",
  service_radius_miles: 150,
  business_email: "hello@regalmoments.com",
  business_phone: "(732) 555-0192",
  website_url: "https://www.regalmoments.com",
  instagram_url: "https://instagram.com/regalmomentsweddings",
  price_range_min: 350_000,
  price_range_max: 800_000,
  pricing_note: "Travel fees may apply for destinations beyond 150 miles.",
  is_verified: true,
  is_featured: true,
  is_active: true,
  avg_rating: 4.9,
  review_count: 127,
  response_time_hrs: 4,
  subscription_tier: "elite" as const,
  categories: [
    { name: "Photography & Videography", slug: "photography" },
  ],
  sub_cultures: [
    { name: "Punjabi", slug: "punjabi" },
    { name: "Gujarati", slug: "gujarati" },
    { name: "Pakistani", slug: "pakistani" },
    { name: "Bengali", slug: "bengali" },
  ],
  pricing: [
    {
      id: "pkg-1",
      package_name: "Essential Collection",
      description:
        "8 hours of photography coverage, 1 lead photographer + 1 second shooter. 400+ edited images delivered in an online gallery. Engagement session included.",
      price_cents: 350_000,
      price_type: "starting_at" as const,
      is_featured: false,
      sort_order: 1,
    },
    {
      id: "pkg-2",
      package_name: "Grand Celebration",
      description:
        "Full multi-day coverage (up to 3 events). 2 lead photographers + 1 assistant. Highlight reel video (3-5 min). 800+ edited images. Custom album design.",
      price_cents: 550_000,
      price_type: "fixed" as const,
      is_featured: true,
      sort_order: 2,
    },
    {
      id: "pkg-3",
      package_name: "Royal Experience",
      description:
        "Unlimited multi-day coverage. Full cinematography team (2 videographers). Same-day edit screened at reception. Drone footage. 1200+ edited images. Premium leather album.",
      price_cents: 800_000,
      price_type: "fixed" as const,
      is_featured: false,
      sort_order: 3,
    },
  ],
  reviews: [
    {
      id: "r-001",
      author_name: "Priya & Arjun M.",
      overall_rating: 5,
      title: "Absolutely phenomenal - exceeded every expectation!",
      body: "Regal Moments captured our 3-day Gujarati wedding beautifully. From the pithi to the vidaai, every emotion was perfectly preserved. The same-day edit at our reception had the entire room in tears. Cannot recommend highly enough.",
      wedding_date: "2024-11-15",
      wedding_city: "Edison, NJ",
      wedding_type: "Hindu",
      created_at: "2024-12-02",
    },
    {
      id: "r-002",
      author_name: "Saira & Omar K.",
      overall_rating: 5,
      title: "The best investment we made for our nikah",
      body: "We hired Regal Moments for our nikah and walima in Houston. They flew out from NJ and it was worth every penny. The team was professional, respectful of our customs, and the photos look like they belong in a magazine.",
      wedding_date: "2024-09-22",
      wedding_city: "Houston, TX",
      wedding_type: "Muslim (Nikah)",
      created_at: "2024-10-10",
    },
    {
      id: "r-003",
      author_name: "Neha & Raj P.",
      overall_rating: 4,
      title: "Great photos, minor delivery delay",
      body: "The photography quality is truly top-notch. Our Punjabi wedding photos are stunning. Only reason for 4 stars is the final gallery took about 2 weeks longer than originally quoted. But the results are beautiful.",
      wedding_date: "2024-08-10",
      wedding_city: "Jersey City, NJ",
      wedding_type: "Sikh (Anand Karaj)",
      created_at: "2024-09-05",
    },
  ],
  review_aggregation: {
    totalReviews: 127,
    averageOverall: 4.9,
    averageQuality: 4.9,
    averageValue: 4.7,
    averageCommunication: 4.8,
    distribution: [1, 2, 4, 12, 108] as [number, number, number, number, number],
  },
};

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  // TODO: Fetch vendor from Supabase by slug
  // For now use sample data
  const vendor = sampleVendor;

  return {
    title: `${vendor.business_name} - ${vendor.categories.map((c) => c.name).join(", ")}`,
    description: vendor.short_description ?? vendor.description?.slice(0, 160),
    openGraph: {
      title: vendor.business_name,
      description: vendor.short_description ?? undefined,
    },
  };
}

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default async function VendorProfilePage({ params }: PageProps) {
  const { slug } = await params;

  // TODO: Fetch real vendor from Supabase using `slug`
  // const vendor = await getVendorBySlug(slug);
  // if (!vendor) notFound();
  const vendor = sampleVendor;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      {/* ----------------------------------------------------------------- */}
      {/* Hero Section                                                       */}
      {/* ----------------------------------------------------------------- */}
      <section className="mb-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          {/* Left: info */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {vendor.is_verified && (
                <Badge variant="secondary" className="gap-1">
                  <ShieldCheck className="size-3" />
                  Verified
                </Badge>
              )}
              {vendor.is_featured && (
                <Badge className="bg-amber-500 text-white hover:bg-amber-500">
                  Featured
                </Badge>
              )}
              <Badge variant="outline" className="capitalize">
                {vendor.subscription_tier} vendor
              </Badge>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {vendor.business_name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-4" />
                {vendor.city}, {vendor.state} {vendor.zip_code}
              </span>
              {vendor.response_time_hrs && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-4" />
                  Responds in ~{vendor.response_time_hrs}h
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                {vendor.avg_rating} ({vendor.review_count} reviews)
              </span>
            </div>

            {/* Category badges */}
            <div className="mt-4 flex flex-wrap gap-2">
              {vendor.categories.map((cat) => (
                <Link key={cat.slug} href={`/categories/${cat.slug}`}>
                  <Badge variant="secondary">{cat.name}</Badge>
                </Link>
              ))}
              {vendor.sub_cultures.map((sc) => (
                <Badge key={sc.slug} variant="outline">
                  {sc.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Right: CTA */}
          <div className="flex flex-col gap-3 lg:items-end">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Starting from</p>
              <p className="text-2xl font-bold">
                ${(vendor.price_range_min / 100).toLocaleString()}
              </p>
              {vendor.pricing_note && (
                <p className="text-xs text-muted-foreground">{vendor.pricing_note}</p>
              )}
            </div>
            <Button size="lg" asChild>
              <Link href="/dashboard/quotes/new">
                <MessageSquareQuote className="size-4" />
                Get a Quote
              </Link>
            </Button>
            <div className="flex gap-2">
              {vendor.website_url && (
                <Button variant="outline" size="sm" asChild>
                  <a href={vendor.website_url} target="_blank" rel="noopener noreferrer">
                    <Globe className="size-3.5" />
                    Website
                  </a>
                </Button>
              )}
              {vendor.instagram_url && (
                <Button variant="outline" size="sm" asChild>
                  <a href={vendor.instagram_url} target="_blank" rel="noopener noreferrer">
                    <Instagram className="size-3.5" />
                    Instagram
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <Separator className="mb-10" />

      {/* ----------------------------------------------------------------- */}
      {/* Tabs                                                               */}
      {/* ----------------------------------------------------------------- */}
      <Tabs defaultValue="about">
        <TabsList variant="line" className="mb-8">
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="packages">Packages</TabsTrigger>
          <TabsTrigger value="reviews">
            Reviews ({vendor.review_count})
          </TabsTrigger>
        </TabsList>

        {/* --- About Tab ------------------------------------------------- */}
        <TabsContent value="about">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-3">About {vendor.business_name}</h2>
                <div className="prose prose-sm max-w-none text-muted-foreground">
                  {vendor.description?.split("\n\n").map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Sub-Culture Specialties</h3>
                <div className="flex flex-wrap gap-2">
                  {vendor.sub_cultures.map((sc) => (
                    <Badge key={sc.slug} variant="outline" className="text-sm">
                      <CheckCircle className="size-3 text-green-500" />
                      {sc.name}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Service Area</h3>
                <p className="text-sm text-muted-foreground">
                  Based in {vendor.city}, {vendor.state}. Serves clients within{" "}
                  {vendor.service_radius_miles} miles. Available for destination
                  events with travel accommodations.
                </p>
              </div>
            </div>

            {/* Sidebar contact info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {vendor.business_email && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="size-4 shrink-0" />
                    <a
                      href={`mailto:${vendor.business_email}`}
                      className="hover:text-foreground transition-colors"
                    >
                      {vendor.business_email}
                    </a>
                  </div>
                )}
                {vendor.business_phone && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="size-4 shrink-0" />
                    <a
                      href={`tel:${vendor.business_phone}`}
                      className="hover:text-foreground transition-colors"
                    >
                      {vendor.business_phone}
                    </a>
                  </div>
                )}
                {vendor.website_url && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Globe className="size-4 shrink-0" />
                    <a
                      href={vendor.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-foreground transition-colors truncate"
                    >
                      {vendor.website_url.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                )}
                {vendor.instagram_url && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Instagram className="size-4 shrink-0" />
                    <a
                      href={vendor.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-foreground transition-colors truncate"
                    >
                      {vendor.instagram_url.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@")}
                    </a>
                  </div>
                )}
                <Separator />
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-4 shrink-0" />
                  <span>
                    {vendor.city}, {vendor.state} {vendor.zip_code}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Service radius: {vendor.service_radius_miles} miles
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* --- Portfolio Tab --------------------------------------------- */}
        <TabsContent value="portfolio">
          <h2 className="text-xl font-semibold mb-6">Portfolio</h2>

          {/* Placeholder grid since we have no real images */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="group relative aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-rose-100 to-amber-100 flex items-center justify-center"
              >
                <div className="text-center">
                  <ImageIcon className="mx-auto size-8 text-muted-foreground/40" />
                  <p className="mt-1 text-xs text-muted-foreground/60">
                    Photo {i + 1}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Portfolio images will appear here once the vendor uploads their work.
          </p>
        </TabsContent>

        {/* --- Packages Tab ---------------------------------------------- */}
        <TabsContent value="packages">
          <h2 className="text-xl font-semibold mb-6">Pricing Packages</h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vendor.pricing.map((pkg) => (
              <Card
                key={pkg.id}
                className={pkg.is_featured ? "ring-2 ring-primary" : ""}
              >
                {pkg.is_featured && (
                  <div className="bg-primary px-4 py-1.5 text-center text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-lg">{pkg.package_name}</CardTitle>
                  <PriceDisplay
                    priceInCents={pkg.price_cents}
                    priceType={pkg.price_type}
                    className="text-2xl"
                  />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {pkg.description}
                  </p>
                  <Button className="mt-6 w-full" asChild>
                    <Link href="/dashboard/quotes/new">
                      <MessageSquareQuote className="size-4" />
                      Request This Package
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {vendor.pricing_note && (
            <p className="mt-6 text-sm text-muted-foreground">
              Note: {vendor.pricing_note}
            </p>
          )}
        </TabsContent>

        {/* --- Reviews Tab ----------------------------------------------- */}
        <TabsContent value="reviews">
          {/* Review Summary */}
          <div className="mb-8 grid gap-6 sm:grid-cols-2">
            <Card>
              <CardContent className="flex items-center gap-6 p-6">
                <div className="text-center">
                  <p className="text-4xl font-bold">{vendor.review_aggregation.averageOverall}</p>
                  <StarRating rating={vendor.review_aggregation.averageOverall} size="sm" />
                  <p className="mt-1 text-xs text-muted-foreground">
                    {vendor.review_aggregation.totalReviews} reviews
                  </p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[5, 4, 3, 2, 1].map((stars) => {
                    const count = vendor.review_aggregation.distribution[stars - 1];
                    const percentage =
                      vendor.review_aggregation.totalReviews > 0
                        ? (count / vendor.review_aggregation.totalReviews) * 100
                        : 0;
                    return (
                      <div key={stars} className="flex items-center gap-2">
                        <span className="w-3 text-xs text-muted-foreground">{stars}</span>
                        <Star className="size-3 fill-amber-400 text-amber-400" />
                        <div className="h-2 flex-1 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-amber-400"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="w-8 text-right text-xs text-muted-foreground">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="grid grid-cols-2 gap-4 p-6">
                {[
                  { label: "Overall", value: vendor.review_aggregation.averageOverall },
                  { label: "Quality", value: vendor.review_aggregation.averageQuality },
                  { label: "Value", value: vendor.review_aggregation.averageValue },
                  { label: "Communication", value: vendor.review_aggregation.averageCommunication },
                ].map((dim) => (
                  <div key={dim.label}>
                    <p className="text-sm font-medium">{dim.label}</p>
                    <div className="flex items-center gap-2">
                      <StarRating rating={dim.value ?? 0} size="sm" />
                      <span className="text-sm font-semibold">
                        {dim.value?.toFixed(1) ?? "N/A"}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Review List */}
          <h3 className="text-lg font-semibold mb-4">Recent Reviews</h3>
          <div className="space-y-6">
            {vendor.reviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold">{review.author_name}</p>
                      <div className="mt-1 flex items-center gap-2">
                        <StarRating rating={review.overall_rating} size="sm" />
                        {review.wedding_type && (
                          <Badge variant="outline" className="text-xs">
                            {review.wedding_type}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="text-right text-xs text-muted-foreground shrink-0">
                      <p>{review.wedding_city}</p>
                      <p>
                        {new Date(review.created_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  {review.title && (
                    <p className="mt-3 font-medium">{review.title}</p>
                  )}
                  <p className="mt-2 text-sm text-muted-foreground">{review.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button variant="outline">Load More Reviews</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
