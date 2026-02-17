import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { VendorCard } from "@/components/vendors/vendor-card";
import { EmptyState } from "@/components/shared/empty-state";
import type { VendorCardData } from "@/components/vendors/vendor-card";

interface VendorGridProps {
  vendors: VendorCardData[];
  className?: string;
}

export function VendorGrid({ vendors, className }: VendorGridProps) {
  if (vendors.length === 0) {
    return (
      <EmptyState
        icon={Search}
        title="No vendors found"
        description="Try adjusting your filters or search terms to find what you're looking for."
        action={{
          label: "Clear Filters",
          href: "/vendors",
        }}
      />
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {vendors.map((vendor) => (
        <VendorCard key={vendor.id} vendor={vendor} />
      ))}
    </div>
  );
}
