"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { VENDOR_CATEGORIES, EVENT_TYPES, WEDDING_TYPES } from "@/lib/constants";
import { Loader2, ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export function QuoteRequestForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [categorySlug, setCategorySlug] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventCity, setEventCity] = useState("");
  const [eventState, setEventState] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [eventType, setEventType] = useState("");
  const [weddingType, setWeddingType] = useState("");
  const [description, setDescription] = useState("");
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");

  const totalSteps = 4;

  async function handleSubmit() {
    if (!categorySlug || !eventCity || !eventState || !description) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/quotes/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category_slug: categorySlug,
          event_date: eventDate || null,
          event_city: eventCity,
          event_state: eventState,
          guest_count: guestCount ? parseInt(guestCount) : null,
          event_type: eventType || null,
          wedding_type: weddingType || null,
          description,
          budget_min_cents: budgetMin
            ? Math.round(parseFloat(budgetMin) * 100)
            : null,
          budget_max_cents: budgetMax
            ? Math.round(parseFloat(budgetMax) * 100)
            : null,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create quote request");
      }

      toast.success("Quote request submitted! Vendors will respond soon.");
      router.push("/dashboard/quotes");
    } catch {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      {/* Progress */}
      <div className="flex items-center gap-2">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full ${
              i + 1 <= step ? "bg-primary" : "bg-muted"
            }`}
          />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        Step {step} of {totalSteps}
      </p>

      {/* Step 1: Category */}
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">What do you need?</h2>
          <p className="text-sm text-muted-foreground">
            Select the type of vendor you&apos;re looking for
          </p>
          <Select value={categorySlug} onValueChange={setCategorySlug}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a category" />
            </SelectTrigger>
            <SelectContent>
              {VENDOR_CATEGORIES.map((cat) => (
                <SelectItem key={cat.slug} value={cat.slug}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            onClick={() => setStep(2)}
            disabled={!categorySlug}
            className="w-full"
          >
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Step 2: Event Details */}
      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Event Details</h2>
          <p className="text-sm text-muted-foreground">
            Tell us about your event so vendors can give accurate quotes
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Event Date</label>
              <Input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Guest Count</label>
              <Input
                type="number"
                placeholder="e.g., 200"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">City *</label>
              <Input
                placeholder="e.g., Houston"
                value={eventCity}
                onChange={(e) => setEventCity(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">State *</label>
              <Input
                placeholder="e.g., TX"
                value={eventState}
                onChange={(e) => setEventState(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Event Type</label>
              <Select value={eventType} onValueChange={setEventType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  {EVENT_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Wedding Type</label>
              <Select value={weddingType} onValueChange={setWeddingType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select tradition" />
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
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(1)}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            <Button
              onClick={() => setStep(3)}
              disabled={!eventCity || !eventState}
              className="flex-1"
            >
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Description */}
      {step === 3 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Describe What You Need</h2>
          <p className="text-sm text-muted-foreground">
            The more detail you provide, the better quotes you&apos;ll receive
          </p>
          <textarea
            className="min-h-[150px] w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder={`Example: We're looking for a photographer for our 3-day Punjabi wedding in Houston. We need coverage for the Mehndi, Sangeet, and main ceremony + reception. Looking for both photo and video. Want a mix of traditional and candid shots. About 300 guests.`}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(2)}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            <Button
              onClick={() => setStep(4)}
              disabled={!description.trim()}
              className="flex-1"
            >
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Budget & Submit */}
      {step === 4 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Your Budget</h2>
          <p className="text-sm text-muted-foreground">
            Optional but helps vendors tailor their quotes
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Minimum Budget ($)</label>
              <Input
                type="number"
                placeholder="e.g., 2000"
                value={budgetMin}
                onChange={(e) => setBudgetMin(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Maximum Budget ($)</label>
              <Input
                type="number"
                placeholder="e.g., 5000"
                value={budgetMax}
                onChange={(e) => setBudgetMax(e.target.value)}
              />
            </div>
          </div>

          {/* Summary */}
          <div className="rounded-lg border bg-muted/50 p-4 space-y-2">
            <h3 className="font-medium">Quote Request Summary</h3>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>
                <strong>Category:</strong>{" "}
                {VENDOR_CATEGORIES.find((c) => c.slug === categorySlug)?.name}
              </p>
              <p>
                <strong>Location:</strong> {eventCity}, {eventState}
              </p>
              {eventDate && (
                <p>
                  <strong>Date:</strong> {eventDate}
                </p>
              )}
              {guestCount && (
                <p>
                  <strong>Guests:</strong> {guestCount}
                </p>
              )}
              {eventType && (
                <p>
                  <strong>Event:</strong> {eventType}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(3)}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Submit Quote Request
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
