import type { Metadata } from "next";
import { VendorSearch } from "@/components/vendors/vendor-search";
import { VendorGrid } from "@/components/vendors/vendor-grid";
import { SAMPLE_VENDORS } from "@/data/sample-vendors";

export const metadata: Metadata = {
  title: "Find South Asian Wedding Vendors",
  description:
    "Browse and compare the best South Asian wedding vendors across the US. Filter by category, sub-culture, location, and budget.",
};

export default function VendorsPage() {
  // TODO: Replace with real Supabase query once connected.
  // The search params would be read via `searchParams` prop and forwarded
  // to a server-side fetcher, e.g.:
  //   const { data, pagination } = await searchVendors(searchParams);
  const vendors = SAMPLE_VENDORS;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Find South Asian Wedding Vendors
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Browse photography, catering, decor, DJs, makeup artists, priests, and
          more. Compare prices, read verified reviews, and request instant
          quotes.
        </p>
      </div>

      {/* Search bar */}
      <VendorSearch className="mb-8 max-w-xl" />

      {/* Info banner - remove once Supabase is wired up */}
      <div className="mb-8 rounded-lg border border-dashed border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        <strong>Development mode:</strong> Filters and search are not yet
        connected to the database. The vendors below are static sample data.
        Full search, filtering, and pagination will work once Supabase is
        integrated.
      </div>

      {/* Vendor grid */}
      <VendorGrid vendors={vendors} />

      {/* Pagination placeholder */}
      <div className="mt-10 flex items-center justify-center">
        <nav
          aria-label="Pagination"
          className="inline-flex items-center gap-1"
        >
          <span className="flex size-9 items-center justify-center rounded-md border text-sm text-muted-foreground">
            &laquo;
          </span>
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground">
            1
          </span>
          <span className="flex size-9 items-center justify-center rounded-md border text-sm text-muted-foreground">
            2
          </span>
          <span className="flex size-9 items-center justify-center rounded-md border text-sm text-muted-foreground">
            3
          </span>
          <span className="flex size-9 items-center justify-center rounded-md border text-sm text-muted-foreground">
            &raquo;
          </span>
        </nav>
      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Showing 1&ndash;8 of 8 vendors (sample data)
      </p>
    </div>
  );
}
