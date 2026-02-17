"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
  className?: string;
}

const sizeClasses = {
  sm: "size-3.5",
  md: "size-5",
  lg: "size-7",
};

export function StarRating({
  rating,
  maxRating = 5,
  size = "md",
  interactive = false,
  onRatingChange,
  className,
}: StarRatingProps) {
  const [hoveredRating, setHoveredRating] = useState<number>(0);

  const displayRating = interactive && hoveredRating > 0 ? hoveredRating : rating;

  function handleClick(starIndex: number) {
    if (interactive && onRatingChange) {
      onRatingChange(starIndex);
    }
  }

  function handleMouseEnter(starIndex: number) {
    if (interactive) {
      setHoveredRating(starIndex);
    }
  }

  function handleMouseLeave() {
    if (interactive) {
      setHoveredRating(0);
    }
  }

  return (
    <div
      className={cn("inline-flex items-center gap-0.5", className)}
      onMouseLeave={handleMouseLeave}
      role={interactive ? "radiogroup" : "img"}
      aria-label={`Rating: ${rating} out of ${maxRating} stars`}
    >
      {Array.from({ length: maxRating }, (_, i) => {
        const starIndex = i + 1;
        const fillPercentage = Math.min(
          Math.max(displayRating - i, 0),
          1
        );

        const isFull = fillPercentage >= 1;
        const isHalf = fillPercentage >= 0.25 && fillPercentage < 0.75;
        const isEmpty = fillPercentage < 0.25;

        return (
          <button
            key={starIndex}
            type="button"
            disabled={!interactive}
            onClick={() => handleClick(starIndex)}
            onMouseEnter={() => handleMouseEnter(starIndex)}
            className={cn(
              "relative shrink-0 p-0 border-0 bg-transparent",
              interactive
                ? "cursor-pointer hover:scale-110 transition-transform"
                : "cursor-default"
            )}
            aria-label={
              interactive ? `Rate ${starIndex} star${starIndex > 1 ? "s" : ""}` : undefined
            }
            tabIndex={interactive ? 0 : -1}
          >
            {/* Empty star (background) */}
            <Star
              className={cn(
                sizeClasses[size],
                "text-muted-foreground/30"
              )}
            />
            {/* Filled star overlay */}
            {!isEmpty && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{
                  width: isHalf ? "50%" : "100%",
                }}
              >
                <Star
                  className={cn(
                    sizeClasses[size],
                    "fill-amber-400 text-amber-400"
                  )}
                />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
