"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";

interface VendorSearchProps {
  defaultValue?: string;
  placeholder?: string;
  className?: string;
}

export function VendorSearch({
  defaultValue = "",
  placeholder = "Search vendors by name, service, or keyword...",
  className,
}: VendorSearchProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [query, setQuery] = useState(defaultValue || searchParams.get("query") || "");
  const debouncedQuery = useDebounce(query, 400);

  // Sync debounced query to URL search params
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const currentQuery = params.get("query") || "";

    if (debouncedQuery === currentQuery) return;

    if (debouncedQuery) {
      params.set("query", debouncedQuery);
    } else {
      params.delete("query");
    }

    // Reset to page 1 on new search
    params.delete("page");

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }, [debouncedQuery, router, pathname, searchParams]);

  return (
    <div className={cn("relative", className)}>
      <Search
        className={cn(
          "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground",
          isPending && "animate-pulse"
        )}
      />
      <Input
        type="search"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="pl-10"
        aria-label="Search vendors"
      />
    </div>
  );
}
