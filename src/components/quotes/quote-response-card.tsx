import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink } from "lucide-react";
import Link from "next/link";

interface QuoteResponseCardProps {
  response: {
    id: string;
    message: string;
    price_cents: number;
    price_note?: string | null;
    estimated_delivery?: string | null;
    status: string;
    created_at: string;
    vendor?: {
      id: string;
      business_name: string;
      slug: string;
      city: string;
      state: string;
      avg_rating: number;
      review_count: number;
    };
  };
}

export function QuoteResponseCard({ response }: QuoteResponseCardProps) {
  const vendor = response.vendor;
  const date = new Date(response.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          {/* Vendor info */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold">
                {vendor?.business_name || "Vendor"}
              </h4>
              <Badge
                variant={
                  response.status === "accepted" ? "default" : "secondary"
                }
              >
                {response.status}
              </Badge>
            </div>
            {vendor && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>
                  {vendor.city}, {vendor.state}
                </span>
                <span>&middot;</span>
                <div className="flex items-center gap-1">
                  <Star
                    size={14}
                    className="fill-amber-400 text-amber-400"
                  />
                  <span>{vendor.avg_rating}</span>
                  <span>({vendor.review_count})</span>
                </div>
              </div>
            )}
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-2xl font-bold">
              ${(response.price_cents / 100).toLocaleString()}
            </p>
            {response.price_note && (
              <p className="text-sm text-muted-foreground">
                {response.price_note}
              </p>
            )}
            <p className="text-xs text-muted-foreground">Quoted {date}</p>
          </div>
        </div>

        {/* Message */}
        <div className="mt-4 rounded-lg bg-muted/50 p-4">
          <p className="text-sm">{response.message}</p>
        </div>

        {response.estimated_delivery && (
          <p className="mt-2 text-sm text-muted-foreground">
            Estimated delivery: {response.estimated_delivery}
          </p>
        )}

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          {vendor && (
            <Link href={`/vendors/${vendor.slug}`}>
              <Button variant="outline" size="sm">
                <ExternalLink className="mr-2 h-3 w-3" />
                View Profile
              </Button>
            </Link>
          )}
          {response.status === "sent" && (
            <Button size="sm">Accept Quote</Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
