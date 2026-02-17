"use client";

import { useCallback, useState, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { StarRating } from "@/components/shared/star-rating";
import type { VendorCategory, SubCulture } from "@/types/database";

interface VendorFiltersProps {
  categories: Pick<VendorCategory, "id" | "name" | "slug">[];
  subCultures: Pick<SubCulture, "id" | "name" | "slug" | "region">[];
  className?: string;
}

type SortOption =
  | "highest_rated"
  | "price_low_high"
  | "price_high_low"
  | "most_reviews"
  | "newest";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "highest_rated", label: "Highest Rated" },
  { value: "price_low_high", label: "Price: Low to High" },
  { value: "price_high_low", label: "Price: High to Low" },
  { value: "most_reviews", label: "Most Reviews" },
  { value: "newest", label: "Newest" },
];

export function VendorFilters({
  categories,
  subCultures,
  className,
}: VendorFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // Read current filter state from URL search params
  const selectedCategories = searchParams.get("categories")?.split(",").filter(Boolean) ?? [];
  const selectedSubCultures = searchParams.get("subcultures")?.split(",").filter(Boolean) ?? [];
  const city = searchParams.get("city") ?? "";
  const state = searchParams.get("state") ?? "";
  const priceMin = searchParams.get("price_min") ?? "";
  const priceMax = searchParams.get("price_max") ?? "";
  const minRating = Number(searchParams.get("min_rating")) || 0;
  const sort = (searchParams.get("sort") as SortOption) || "highest_rated";

  // Local state for text inputs (synced to URL on change)
  const [cityInput, setCityInput] = useState(city);
  const [stateInput, setStateInput] = useState(state);
  const [priceMinInput, setPriceMinInput] = useState(priceMin);
  const [priceMaxInput, setPriceMaxInput] = useState(priceMax);

  const updateSearchParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });

      // Always reset to page 1 when filters change
      params.delete("page");

      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [router, pathname, searchParams]
  );

  function toggleCategory(slug: string) {
    const updated = selectedCategories.includes(slug)
      ? selectedCategories.filter((s) => s !== slug)
      : [...selectedCategories, slug];
    updateSearchParams({ categories: updated.join(",") });
  }

  function toggleSubCulture(slug: string) {
    const updated = selectedSubCultures.includes(slug)
      ? selectedSubCultures.filter((s) => s !== slug)
      : [...selectedSubCultures, slug];
    updateSearchParams({ subcultures: updated.join(",") });
  }

  function handleCityBlur() {
    if (cityInput !== city) {
      updateSearchParams({ city: cityInput });
    }
  }

  function handleStateBlur() {
    if (stateInput !== state) {
      updateSearchParams({ state: stateInput });
    }
  }

  function handlePriceMinBlur() {
    if (priceMinInput !== priceMin) {
      updateSearchParams({ price_min: priceMinInput });
    }
  }

  function handlePriceMaxBlur() {
    if (priceMaxInput !== priceMax) {
      updateSearchParams({ price_max: priceMaxInput });
    }
  }

  function handleSortChange(value: string) {
    updateSearchParams({ sort: value });
  }

  function handleMinRatingChange(rating: number) {
    updateSearchParams({ min_rating: rating === minRating ? "" : String(rating) });
  }

  function clearAllFilters() {
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
    setCityInput("");
    setStateInput("");
    setPriceMinInput("");
    setPriceMaxInput("");
  }

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedSubCultures.length > 0 ||
    city ||
    state ||
    priceMin ||
    priceMax ||
    minRating > 0 ||
    sort !== "highest_rated";

  // Group subcultures by region
  const subCulturesByRegion = subCultures.reduce<
    Record<string, Pick<SubCulture, "id" | "name" | "slug" | "region">[]>
  >((acc, sc) => {
    const region = sc.region ?? "Other";
    if (!acc[region]) {
      acc[region] = [];
    }
    acc[region].push(sc);
    return acc;
  }, {});

  return (
    <aside
      className={cn(
        "flex flex-col gap-6",
        isPending && "opacity-70 pointer-events-none transition-opacity",
        className
      )}
    >
      {/* Sort */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Sort By</label>
        <Select value={sort} onValueChange={handleSortChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Sort by..." />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Categories (checkboxes) */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Categories</label>
        <div className="flex flex-col gap-1.5 max-h-60 overflow-y-auto">
          {categories.map((cat) => (
            <label
              key={cat.slug}
              className="flex items-center gap-2 cursor-pointer text-sm hover:text-foreground"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.slug)}
                onChange={() => toggleCategory(cat.slug)}
                className="size-4 rounded border-input accent-primary"
              />
              <span
                className={cn(
                  "text-muted-foreground",
                  selectedCategories.includes(cat.slug) && "text-foreground font-medium"
                )}
              >
                {cat.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Separator />

      {/* Sub-cultures (grouped by region) */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Sub-Culture / Tradition</label>
        <div className="flex flex-col gap-3 max-h-72 overflow-y-auto">
          {Object.entries(subCulturesByRegion).map(([region, cultures]) => (
            <div key={region} className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {region}
              </span>
              {cultures.map((sc) => (
                <label
                  key={sc.slug}
                  className="flex items-center gap-2 cursor-pointer text-sm pl-2"
                >
                  <input
                    type="checkbox"
                    checked={selectedSubCultures.includes(sc.slug)}
                    onChange={() => toggleSubCulture(sc.slug)}
                    className="size-4 rounded border-input accent-primary"
                  />
                  <span
                    className={cn(
                      "text-muted-foreground",
                      selectedSubCultures.includes(sc.slug) && "text-foreground font-medium"
                    )}
                  >
                    {sc.name}
                  </span>
                </label>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Location */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Location</label>
        <Input
          placeholder="City"
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
          onBlur={handleCityBlur}
          onKeyDown={(e) => e.key === "Enter" && handleCityBlur()}
        />
        <Input
          placeholder="State"
          value={stateInput}
          onChange={(e) => setStateInput(e.target.value)}
          onBlur={handleStateBlur}
          onKeyDown={(e) => e.key === "Enter" && handleStateBlur()}
        />
      </div>

      <Separator />

      {/* Price range */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Price Range</label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Min ($)"
            value={priceMinInput}
            onChange={(e) => setPriceMinInput(e.target.value)}
            onBlur={handlePriceMinBlur}
            onKeyDown={(e) => e.key === "Enter" && handlePriceMinBlur()}
            min={0}
          />
          <span className="text-muted-foreground text-sm shrink-0">to</span>
          <Input
            type="number"
            placeholder="Max ($)"
            value={priceMaxInput}
            onChange={(e) => setPriceMaxInput(e.target.value)}
            onBlur={handlePriceMaxBlur}
            onKeyDown={(e) => e.key === "Enter" && handlePriceMaxBlur()}
            min={0}
          />
        </div>
      </div>

      <Separator />

      {/* Minimum rating */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Minimum Rating</label>
        <StarRating
          rating={minRating}
          size="md"
          interactive
          onRatingChange={handleMinRatingChange}
        />
        {minRating > 0 && (
          <p className="text-xs text-muted-foreground">
            {minRating}+ stars
          </p>
        )}
      </div>

      <Separator />

      {/* Clear all filters */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-muted-foreground"
          onClick={clearAllFilters}
        >
          <X className="size-3.5" />
          Clear All Filters
        </Button>
      )}
    </aside>
  );
}
