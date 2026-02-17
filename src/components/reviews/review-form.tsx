"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WEDDING_TYPES } from "@/lib/constants";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface ReviewFormProps {
  vendorId: string;
  vendorName: string;
  onSuccess?: () => void;
}

function InteractiveStars({
  rating,
  onRate,
  label,
}: {
  rating: number;
  onRate: (r: number) => void;
  label: string;
}) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-3">
      <span className="w-32 text-sm text-muted-foreground">{label}</span>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            type="button"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(0)}
            onClick={() => onRate(i)}
            className="p-0.5"
          >
            <Star
              size={24}
              className={
                i <= (hover || rating)
                  ? "fill-amber-400 text-amber-400"
                  : "fill-muted text-muted hover:fill-amber-200 hover:text-amber-200"
              }
            />
          </button>
        ))}
      </div>
      {rating > 0 && (
        <span className="text-sm text-muted-foreground">{rating}/5</span>
      )}
    </div>
  );
}

export function ReviewForm({ vendorId, vendorName, onSuccess }: ReviewFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [overallRating, setOverallRating] = useState(0);
  const [qualityRating, setQualityRating] = useState(0);
  const [valueRating, setValueRating] = useState(0);
  const [communicationRating, setCommunicationRating] = useState(0);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const [weddingDate, setWeddingDate] = useState("");
  const [weddingCity, setWeddingCity] = useState("");
  const [weddingType, setWeddingType] = useState("");
  const [amountPaid, setAmountPaid] = useState("");

  async function handleSubmit() {
    if (overallRating === 0) {
      toast.error("Please provide an overall rating");
      return;
    }
    if (!body.trim()) {
      toast.error("Please write a review");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/reviews/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vendor_id: vendorId,
          overall_rating: overallRating,
          quality_rating: qualityRating || null,
          value_rating: valueRating || null,
          communication_rating: communicationRating || null,
          title: title || null,
          body,
          wedding_date: weddingDate || null,
          wedding_city: weddingCity || null,
          wedding_type: weddingType || null,
          amount_paid_cents: amountPaid
            ? Math.round(parseFloat(amountPaid) * 100)
            : null,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit review");
      }

      toast.success("Review submitted! It will appear after approval.");
      onSuccess?.();
    } catch {
      toast.error("Failed to submit review. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Review {vendorName}</h3>

      {step === 1 && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Rate your experience with this vendor
          </p>
          <InteractiveStars
            rating={overallRating}
            onRate={setOverallRating}
            label="Overall *"
          />
          <InteractiveStars
            rating={qualityRating}
            onRate={setQualityRating}
            label="Quality"
          />
          <InteractiveStars
            rating={valueRating}
            onRate={setValueRating}
            label="Value"
          />
          <InteractiveStars
            rating={communicationRating}
            onRate={setCommunicationRating}
            label="Communication"
          />
          <Button
            onClick={() => setStep(2)}
            disabled={overallRating === 0}
            className="mt-4"
          >
            Next
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Tell others about your experience
          </p>
          <div className="space-y-2">
            <label className="text-sm font-medium">Review Title</label>
            <Input
              placeholder="Summarize your experience"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Your Review *</label>
            <textarea
              className="min-h-[120px] w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="What was your experience working with this vendor? What did they do well? What could be improved?"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(3)} disabled={!body.trim()}>
              Next
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Optional: Add wedding details for context
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Wedding Date</label>
              <Input
                type="date"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Wedding City</label>
              <Input
                placeholder="e.g., Houston, TX"
                value={weddingCity}
                onChange={(e) => setWeddingCity(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Wedding Type</label>
              <Select value={weddingType} onValueChange={setWeddingType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {WEDDING_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Amount Paid ($)</label>
              <Input
                type="number"
                placeholder="e.g., 3500"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Review"
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
