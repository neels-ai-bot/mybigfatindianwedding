"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, MapPin, MessageSquareQuote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/shared/star-rating";
import { PriceRangeDisplay } from "@/components/shared/price-display";
import type { VendorProfile, VendorCategory, SubCulture, PortfolioImage } from "@/types/database";

export interface VendorCardData {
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
  subscription_tier: VendorProfile["subscription_tier"];
  categories: Pick<VendorCategory, "name" | "slug">[];
  sub_cultures: Pick<SubCulture, "name" | "slug">[];
  portfolio_images: Pick<PortfolioImage, "image_url" | "caption">[];
}

interface VendorCardProps {
  vendor: VendorCardData;
  className?: string;
}

/** Gradient placeholders when vendor has no portfolio images */
const placeholderGradients = [
  "from-rose-400 to-orange-300",
  "from-violet-400 to-pink-300",
  "from-sky-400 to-emerald-300",
  "from-amber-400 to-rose-300",
  "from-fuchsia-400 to-violet-300",
];

function getPlaceholderGradient(id: string): string {
  const index =
    id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    placeholderGradients.length;
  return placeholderGradients[index];
}

export function VendorCard({ vendor, className }: VendorCardProps) {
  const coverImage = vendor.portfolio_images[0] ?? null;
  const gradient = getPlaceholderGradient(vendor.id);

  return (
    <Card
      className={cn(
        "group relative overflow-hidden p-0 transition-shadow hover:shadow-md",
        vendor.is_featured && "ring-2 ring-amber-400/50",
        className
      )}
    >
      <Link
        href={`/vendors/${vendor.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View ${vendor.business_name} profile`}
      >
        <span className="sr-only">View {vendor.business_name}</span>
      </Link>

      {/* Cover image / placeholder */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {coverImage ? (
          <Image
            src={coverImage.image_url}
            alt={coverImage.caption || `${vendor.business_name} portfolio`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div
            className={cn(
              "flex h-full w-full items-center justify-center bg-gradient-to-br",
              gradient
            )}
          >
            <span className="text-3xl font-bold text-white/80">
              {vendor.business_name.charAt(0)}
            </span>
          </div>
        )}

        {/* Save / heart button */}
        <button
          type="button"
          className="absolute top-3 right-3 z-20 flex size-8 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm transition-colors hover:bg-white"
          aria-label={`Save ${vendor.business_name}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            // Save functionality placeholder
          }}
        >
          <Heart className="size-4 text-muted-foreground" />
        </button>

        {/* Featured badge */}
        {vendor.is_featured && (
          <Badge className="absolute top-3 left-3 z-20 bg-amber-500 text-white hover:bg-amber-500">
            Featured
          </Badge>
        )}
      </div>

      {/* Card content */}
      <CardContent className="flex flex-col gap-3 p-4">
        {/* Business name and location */}
        <div>
          <h3 className="text-base font-semibold leading-tight line-clamp-1 group-hover:text-primary transition-colors">
            {vendor.business_name}
          </h3>
          {(vendor.city || vendor.state) && (
            <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3 shrink-0" />
              <span className="line-clamp-1">
                {[vendor.city, vendor.state].filter(Boolean).join(", ")}
              </span>
            </p>
          )}
        </div>

        {/* Short description */}
        {vendor.short_description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {vendor.short_description}
          </p>
        )}

        {/* Category badges */}
        {vendor.categories.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {vendor.categories.slice(0, 2).map((cat) => (
              <Badge key={cat.slug} variant="secondary" className="text-xs">
                {cat.name}
              </Badge>
            ))}
            {vendor.categories.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{vendor.categories.length - 2}
              </Badge>
            )}
          </div>
        )}

        {/* Sub-culture badges */}
        {vendor.sub_cultures.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {vendor.sub_cultures.slice(0, 3).map((sc) => (
              <Badge key={sc.slug} variant="outline" className="text-xs">
                {sc.name}
              </Badge>
            ))}
            {vendor.sub_cultures.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{vendor.sub_cultures.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Rating and price */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <StarRating rating={vendor.avg_rating} size="sm" />
            <span className="text-sm text-muted-foreground">
              ({vendor.review_count})
            </span>
          </div>
          <PriceRangeDisplay
            minCents={vendor.price_range_min}
            maxCents={vendor.price_range_max}
            className="text-sm"
          />
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 pt-1">
          <Button
            size="sm"
            variant="outline"
            className="relative z-20 flex-1"
            asChild
          >
            <Link href={`/vendors/${vendor.slug}`}>View Profile</Link>
          </Button>
          <Button
            size="sm"
            className="relative z-20 flex-1"
            asChild
          >
            <Link href={`/vendors/${vendor.slug}?quote=true`}>
              <MessageSquareQuote className="size-3.5" />
              Get Quote
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
