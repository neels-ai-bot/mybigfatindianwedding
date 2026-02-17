import { Star } from "lucide-react";

interface ReviewSummaryProps {
  avgRating: number;
  totalReviews: number;
  distribution?: { [key: number]: number };
}

export function ReviewSummary({
  avgRating,
  totalReviews,
  distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
}: ReviewSummaryProps) {
  const maxCount = Math.max(...Object.values(distribution), 1);

  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-12">
      {/* Average rating */}
      <div className="text-center">
        <p className="text-5xl font-bold">{avgRating.toFixed(1)}</p>
        <div className="mt-2 flex justify-center gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={20}
              className={
                i <= Math.round(avgRating)
                  ? "fill-amber-400 text-amber-400"
                  : "fill-muted text-muted"
              }
            />
          ))}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {totalReviews} {totalReviews === 1 ? "review" : "reviews"}
        </p>
      </div>

      {/* Distribution bars */}
      <div className="flex-1 space-y-2">
        {[5, 4, 3, 2, 1].map((stars) => {
          const count = distribution[stars] || 0;
          const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
          return (
            <div key={stars} className="flex items-center gap-3">
              <span className="w-8 text-right text-sm text-muted-foreground">
                {stars}
              </span>
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-amber-400 transition-all"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="w-8 text-sm text-muted-foreground">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
