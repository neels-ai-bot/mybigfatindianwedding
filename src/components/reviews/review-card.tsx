import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ReviewCardProps {
  review: {
    id: string;
    overall_rating: number;
    quality_rating?: number | null;
    value_rating?: number | null;
    communication_rating?: number | null;
    title?: string | null;
    body: string;
    wedding_date?: string | null;
    wedding_city?: string | null;
    wedding_type?: string | null;
    amount_paid_cents?: number | null;
    vendor_response?: string | null;
    created_at: string;
    author?: { full_name: string } | null;
  };
}

function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= rating
              ? "fill-amber-400 text-amber-400"
              : "fill-muted text-muted"
          }
        />
      ))}
    </div>
  );
}

export function ReviewCard({ review }: ReviewCardProps) {
  const date = review.created_at
    ? new Date(review.created_at).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <Card>
      <CardContent className="space-y-4 p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Stars rating={review.overall_rating} />
              <span className="text-sm font-medium">
                {review.overall_rating}.0
              </span>
            </div>
            {review.title && (
              <h4 className="mt-1 font-semibold">{review.title}</h4>
            )}
          </div>
          <span className="text-sm text-muted-foreground">{date}</span>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {review.body}
        </p>

        {/* Sub-ratings */}
        {(review.quality_rating ||
          review.value_rating ||
          review.communication_rating) && (
          <div className="flex flex-wrap gap-4 text-sm">
            {review.quality_rating && (
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">Quality:</span>
                <Stars rating={review.quality_rating} size={12} />
              </div>
            )}
            {review.value_rating && (
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">Value:</span>
                <Stars rating={review.value_rating} size={12} />
              </div>
            )}
            {review.communication_rating && (
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">Communication:</span>
                <Stars rating={review.communication_rating} size={12} />
              </div>
            )}
          </div>
        )}

        {/* Wedding details */}
        <div className="flex flex-wrap gap-2">
          {review.wedding_type && (
            <Badge variant="secondary">{review.wedding_type}</Badge>
          )}
          {review.wedding_city && (
            <Badge variant="outline">{review.wedding_city}</Badge>
          )}
          {review.amount_paid_cents && (
            <Badge variant="outline">
              Paid ${(review.amount_paid_cents / 100).toLocaleString()}
            </Badge>
          )}
        </div>

        {/* Author */}
        <div className="text-sm text-muted-foreground">
          — {review.author?.full_name || "Anonymous Couple"}
        </div>

        {/* Vendor response */}
        {review.vendor_response && (
          <div className="rounded-lg bg-muted/50 p-4">
            <p className="text-sm font-medium">Vendor Response:</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {review.vendor_response}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
