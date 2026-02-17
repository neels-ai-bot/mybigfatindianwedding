"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WEDDING_TYPES } from "@/lib/constants";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function CoupleProfilePage() {
  const [loading, setLoading] = useState(false);
  const [partner1, setPartner1] = useState("");
  const [partner2, setPartner2] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [weddingCity, setWeddingCity] = useState("");
  const [weddingState, setWeddingState] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [weddingType, setWeddingType] = useState("");
  const [totalBudget, setTotalBudget] = useState("");

  async function handleSave() {
    setLoading(true);
    // TODO: Save to Supabase
    setTimeout(() => {
      toast.success("Profile saved!");
      setLoading(false);
    }, 500);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Your Profile</h1>
        <p className="text-muted-foreground">
          Tell us about your wedding so we can personalize your experience
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Wedding Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Partner 1 Name</label>
              <Input
                placeholder="First name"
                value={partner1}
                onChange={(e) => setPartner1(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Partner 2 Name</label>
              <Input
                placeholder="First name"
                value={partner2}
                onChange={(e) => setPartner2(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Wedding Date</label>
              <Input
                type="date"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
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
              <label className="text-sm font-medium">Wedding City</label>
              <Input
                placeholder="e.g., Houston"
                value={weddingCity}
                onChange={(e) => setWeddingCity(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">State</label>
              <Input
                placeholder="e.g., TX"
                value={weddingState}
                onChange={(e) => setWeddingState(e.target.value)}
              />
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
            <div className="space-y-2">
              <label className="text-sm font-medium">Total Budget ($)</label>
              <Input
                type="number"
                placeholder="e.g., 80000"
                value={totalBudget}
                onChange={(e) => setTotalBudget(e.target.value)}
              />
            </div>
          </div>

          <Button onClick={handleSave} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Profile"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
