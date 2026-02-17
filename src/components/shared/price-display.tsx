import { cn } from "@/lib/utils";
import type { PriceType } from "@/types/database";

interface PriceDisplayProps {
  priceInCents: number;
  priceType?: PriceType;
  showFrom?: boolean;
  className?: string;
}

function formatCentsToDollars(cents: number): string {
  const dollars = cents / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(dollars);
}

function getPriceSuffix(priceType?: PriceType): string {
  switch (priceType) {
    case "per_hour":
      return "/hr";
    case "per_plate":
      return "/plate";
    case "custom":
      return "";
    default:
      return "";
  }
}

export function PriceDisplay({
  priceInCents,
  priceType,
  showFrom = false,
  className,
}: PriceDisplayProps) {
  const formatted = formatCentsToDollars(priceInCents);
  const suffix = getPriceSuffix(priceType);
  const isStartingAt = priceType === "starting_at" || showFrom;

  return (
    <span className={cn("inline-flex items-baseline gap-1", className)}>
      {isStartingAt && (
        <span className="text-muted-foreground text-sm font-normal">From</span>
      )}
      <span className="font-semibold">{formatted}</span>
      {suffix && (
        <span className="text-muted-foreground text-sm font-normal">{suffix}</span>
      )}
    </span>
  );
}

/**
 * Format a price range (min/max) for display.
 * Returns "Free" if both are null/0, single price if only min, range if both.
 */
export function PriceRangeDisplay({
  minCents,
  maxCents,
  className,
}: {
  minCents: number | null;
  maxCents: number | null;
  className?: string;
}) {
  if (!minCents && !maxCents) {
    return (
      <span className={cn("text-muted-foreground text-sm", className)}>
        Contact for pricing
      </span>
    );
  }

  if (minCents && maxCents && minCents !== maxCents) {
    return (
      <span className={cn("font-semibold", className)}>
        {formatCentsToDollars(minCents)} &ndash; {formatCentsToDollars(maxCents)}
      </span>
    );
  }

  const price = minCents || maxCents || 0;
  return (
    <span className={cn("font-semibold", className)}>
      {formatCentsToDollars(price)}
    </span>
  );
}
