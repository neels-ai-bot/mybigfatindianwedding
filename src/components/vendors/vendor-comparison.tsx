import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/shared/star-rating";
import { PriceRangeDisplay } from "@/components/shared/price-display";
import type { VendorProfile, VendorCategory, SubCulture } from "@/types/database";

interface ComparisonVendor {
  id: string;
  business_name: string;
  slug: string;
  city: string;
  state: string;
  avg_rating: number;
  review_count: number;
  price_range_min: number | null;
  price_range_max: number | null;
  response_time_hrs: number | null;
  categories: Pick<VendorCategory, "name" | "slug">[];
  sub_cultures: Pick<SubCulture, "name" | "slug">[];
}

interface VendorComparisonProps {
  vendors: ComparisonVendor[];
  className?: string;
}

interface ComparisonRow {
  label: string;
  render: (vendor: ComparisonVendor) => React.ReactNode;
}

function formatResponseTime(hours: number | null): string {
  if (hours === null) return "Not specified";
  if (hours < 1) return "< 1 hour";
  if (hours === 1) return "1 hour";
  if (hours < 24) return `${hours} hours`;
  const days = Math.round(hours / 24);
  return days === 1 ? "1 day" : `${days} days`;
}

const comparisonRows: ComparisonRow[] = [
  {
    label: "Rating",
    render: (vendor) => (
      <div className="flex flex-col items-center gap-1">
        <StarRating rating={vendor.avg_rating} size="sm" />
        <span className="text-sm font-medium">{vendor.avg_rating.toFixed(1)}</span>
      </div>
    ),
  },
  {
    label: "Reviews",
    render: (vendor) => (
      <span className="text-sm font-medium">{vendor.review_count}</span>
    ),
  },
  {
    label: "Price Range",
    render: (vendor) => (
      <PriceRangeDisplay
        minCents={vendor.price_range_min}
        maxCents={vendor.price_range_max}
        className="text-sm"
      />
    ),
  },
  {
    label: "Location",
    render: (vendor) => (
      <span className="text-sm">
        {[vendor.city, vendor.state].filter(Boolean).join(", ") || "Not specified"}
      </span>
    ),
  },
  {
    label: "Categories",
    render: (vendor) => (
      <div className="flex flex-wrap justify-center gap-1">
        {vendor.categories.length > 0 ? (
          vendor.categories.map((cat) => (
            <Badge key={cat.slug} variant="secondary" className="text-xs">
              {cat.name}
            </Badge>
          ))
        ) : (
          <span className="text-sm text-muted-foreground">None listed</span>
        )}
      </div>
    ),
  },
  {
    label: "Response Time",
    render: (vendor) => (
      <span className="text-sm">
        {formatResponseTime(vendor.response_time_hrs)}
      </span>
    ),
  },
];

export function VendorComparison({ vendors, className }: VendorComparisonProps) {
  if (vendors.length < 2) return null;

  // Limit to 3 vendors max
  const compareVendors = vendors.slice(0, 3);

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader>
        <CardTitle>Compare Vendors</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="px-4 py-3 text-sm font-medium text-muted-foreground w-[140px] shrink-0">
                  &nbsp;
                </th>
                {compareVendors.map((vendor) => (
                  <th
                    key={vendor.id}
                    className="px-4 py-3 text-center"
                  >
                    <a
                      href={`/vendors/${vendor.slug}`}
                      className="text-sm font-semibold hover:text-primary transition-colors"
                    >
                      {vendor.business_name}
                    </a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, index) => (
                <tr
                  key={row.label}
                  className={cn(
                    "border-b last:border-b-0",
                    index % 2 === 0 && "bg-muted/20"
                  )}
                >
                  <td className="px-4 py-3 text-sm font-medium text-muted-foreground w-[140px] shrink-0">
                    {row.label}
                  </td>
                  {compareVendors.map((vendor) => (
                    <td
                      key={vendor.id}
                      className="px-4 py-3 text-center"
                    >
                      {row.render(vendor)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
