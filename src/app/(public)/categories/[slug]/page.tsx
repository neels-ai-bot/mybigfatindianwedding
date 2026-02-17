import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { VendorSearch } from "@/components/vendors/vendor-search";
import { VendorGrid } from "@/components/vendors/vendor-grid";
import { VENDOR_CATEGORIES } from "@/lib/constants";
import { SAMPLE_VENDORS } from "@/data/sample-vendors";

// ---------------------------------------------------------------------------
// Category descriptions for SEO and hero copy
// ---------------------------------------------------------------------------

const categoryMeta: Record<string, { description: string; longDescription: string }> = {
  photography: {
    description:
      "Find the best South Asian wedding photographers and videographers near you.",
    longDescription:
      "Browse top-rated photographers and cinematographers who specialize in Hindu, Sikh, Muslim, and fusion wedding ceremonies. Compare portfolios, pricing, and reviews to find the perfect fit for your celebration.",
  },
  catering: {
    description:
      "Compare South Asian wedding caterers offering authentic cuisine for your big day.",
    longDescription:
      "Discover caterers who specialize in multi-regional Indian, Pakistani, and Bangladeshi cuisine. Filter by dietary options including vegetarian, Jain, halal, and vegan menus for events of any size.",
  },
  "decoration-mandap": {
    description:
      "Book mandap builders, floral designers, and full venue decorators.",
    longDescription:
      "Find decorators who create stunning mandaps, floral installations, and complete venue transformations for South Asian weddings. From traditional to contemporary, compare styles and pricing.",
  },
  "dj-music": {
    description:
      "Hire DJs and MCs for your sangeet, reception, and cocktail hour.",
    longDescription:
      "Browse DJs and entertainment professionals who know how to keep the energy high at South Asian celebrations. Bollywood, Bhangra, EDM, hip-hop, and everything in between.",
  },
  "bridal-makeup": {
    description:
      "Book bridal makeup artists and hairstylists for your wedding day.",
    longDescription:
      "Find makeup artists who specialize in South Asian bridal looks. From HD airbrush to traditional styles, compare portfolios and book the perfect artist for your mehndi, sangeet, and wedding day.",
  },
  "mehndi-artists": {
    description:
      "Hire mehndi and henna artists for bridal and party designs.",
    longDescription:
      "Discover talented mehndi artists offering bridal, Arabic, Rajasthani, and fusion henna designs. Book for your mehndi party or bridal session.",
  },
  "priests-pandits": {
    description:
      "Find Hindu pandits, Sikh granthis, and Muslim officiants for your ceremony.",
    longDescription:
      "Connect with experienced priests and officiants who perform authentic wedding ceremonies. Available for Hindu, Sikh, Muslim, Jain, and interfaith celebrations with bilingual services.",
  },
  "wedding-planners": {
    description:
      "Hire wedding planners who understand South Asian celebrations.",
    longDescription:
      "Browse wedding coordinators and full-service planners experienced with multi-day South Asian weddings. From vendor management to timeline coordination, find your planning partner.",
  },
  invitations: {
    description:
      "Order custom South Asian wedding invitations and stationery.",
    longDescription:
      "Find designers who create beautiful wedding invitations, save-the-dates, and stationery suites that reflect your heritage and personal style.",
  },
  "bridal-wear": {
    description:
      "Shop lehengas, sherwanis, saris, and bridal jewelry for your wedding.",
    longDescription:
      "Browse boutiques and designers offering stunning bridal wear and jewelry. From designer lehengas and sherwanis to statement jewelry pieces, find everything for your wedding wardrobe.",
  },
  "baraat-services": {
    description:
      "Book horse and carriage rentals for your baraat procession.",
    longDescription:
      "Find baraat service providers offering decorated horses, carriages, vintage cars, and full procession coordination for your grand entrance.",
  },
  "cake-sweets": {
    description:
      "Order wedding cakes and mithai for your South Asian celebration.",
    longDescription:
      "Discover bakeries and sweet shops that create custom wedding cakes, mithai boxes, and dessert tables that blend South Asian flavors with modern presentation.",
  },
  "lighting-av": {
    description:
      "Hire lighting designers and AV production for your wedding events.",
    longDescription:
      "Find lighting and AV professionals who specialize in creating the perfect ambiance for South Asian wedding celebrations. From uplighting to LED walls.",
  },
  venues: {
    description:
      "Search wedding venues experienced with South Asian celebrations.",
    longDescription:
      "Discover banquet halls, hotels, and outdoor venues that regularly host South Asian weddings. Filter by capacity, location, and amenities.",
  },
  "photo-booth": {
    description:
      "Rent photo booths with Bollywood props for your wedding events.",
    longDescription:
      "Browse photo booth providers offering Bollywood-themed props, digital backdrops, GIF booths, and instant prints for your sangeet, reception, or cocktail hour.",
  },
  choreography: {
    description:
      "Hire choreographers for sangeet performances and first dances.",
    longDescription:
      "Find experienced choreographers who create show-stopping sangeet performances, first dance routines, and flash mob moments for your wedding celebration.",
  },
  "live-music": {
    description:
      "Book dhol players, brass bands, and live musicians for your events.",
    longDescription:
      "Discover live music performers including dhol players, brass bands, sitar players, and vocalists who bring authentic energy to baraat processions and events.",
  },
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = VENDOR_CATEGORIES.find((c) => c.slug === slug);
  if (!category) return { title: "Category Not Found" };

  const meta = categoryMeta[slug];

  return {
    title: `${category.name} - South Asian Wedding Vendors`,
    description: meta?.description ?? `Browse ${category.name} vendors for your South Asian wedding.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = VENDOR_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const meta = categoryMeta[slug];

  // TODO: Replace with Supabase query filtered by category
  // const vendors = await getVendorsByCategory(slug, searchParams);
  const vendors = SAMPLE_VENDORS.filter((v) =>
    v.categories.some((c) => c.slug === slug)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      {/* Back link */}
      <div className="mb-6">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/categories">
            <ArrowLeft className="size-4" />
            All Categories
          </Link>
        </Button>
      </div>

      {/* Hero */}
      <div className="mb-8">
        <Badge variant="secondary" className="mb-2">
          {category.name}
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {category.name}
        </h1>
        {meta?.longDescription && (
          <p className="mt-3 max-w-3xl text-muted-foreground">
            {meta.longDescription}
          </p>
        )}
      </div>

      {/* Search */}
      <VendorSearch
        className="mb-8 max-w-xl"
        placeholder={`Search ${category.name.toLowerCase()} vendors...`}
      />

      {/* Vendor grid */}
      {vendors.length > 0 ? (
        <>
          <p className="mb-4 text-sm text-muted-foreground">
            Showing {vendors.length} vendor{vendors.length !== 1 ? "s" : ""} in{" "}
            {category.name}
          </p>
          <VendorGrid vendors={vendors} />
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-muted mb-4">
            <span className="text-2xl text-muted-foreground">?</span>
          </div>
          <h2 className="text-lg font-semibold">No vendors found</h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            There are no sample vendors in the {category.name} category yet.
            Once the database is connected, vendors will appear here.
          </p>
          <Button className="mt-6" asChild>
            <Link href="/vendors">Browse All Vendors</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
