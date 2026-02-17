import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/shared/price-display";
import type { VendorPricing } from "@/types/database";

interface VendorPricingTableProps {
  packages: VendorPricing[];
  className?: string;
}

export function VendorPricingTable({ packages, className }: VendorPricingTableProps) {
  if (packages.length === 0) return null;

  const sortedPackages = [...packages].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {sortedPackages.map((pkg) => (
        <Card
          key={pkg.id}
          className={cn(
            "relative",
            pkg.is_featured &&
              "ring-2 ring-primary shadow-md"
          )}
        >
          {pkg.is_featured && (
            <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
              Most Popular
            </Badge>
          )}

          <CardHeader>
            <CardTitle className="text-lg">{pkg.package_name}</CardTitle>
            <div className="mt-2">
              <PriceDisplay
                priceInCents={pkg.price_cents}
                priceType={pkg.price_type}
                className="text-2xl"
              />
            </div>
          </CardHeader>

          <CardContent>
            {pkg.description && (
              <CardDescription className="whitespace-pre-line">
                {pkg.description}
              </CardDescription>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
