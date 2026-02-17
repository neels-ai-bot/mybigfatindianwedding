"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2, Star } from "lucide-react";
import { toast } from "sonner";

interface PricingPackage {
  id: string;
  name: string;
  description: string;
  price: string;
  priceType: string;
  featured: boolean;
}

export default function VendorPricingPage() {
  const [packages, setPackages] = useState<PricingPackage[]>([]);

  function addPackage() {
    setPackages([
      ...packages,
      {
        id: Date.now().toString(),
        name: "",
        description: "",
        price: "",
        priceType: "fixed",
        featured: false,
      },
    ]);
  }

  function removePackage(id: string) {
    setPackages(packages.filter((p) => p.id !== id));
  }

  function updatePackage(id: string, field: string, value: string | boolean) {
    setPackages(
      packages.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  }

  function handleSave() {
    // TODO: Save to Supabase
    toast.success("Pricing packages saved!");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Pricing Packages</h1>
        <p className="text-muted-foreground">
          Set up your service packages so couples can see your pricing upfront
        </p>
      </div>

      {packages.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
            <div className="rounded-full bg-primary/10 p-4">
              <Star className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">No pricing packages yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Add your service packages with pricing. Transparent pricing
                helps you get more bookings.
              </p>
            </div>
            <Button onClick={addPackage}>
              <Plus className="mr-2 h-4 w-4" /> Add Your First Package
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="space-y-4">
            {packages.map((pkg, index) => (
              <Card key={pkg.id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-base">
                    Package {index + 1}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removePackage(pkg.id)}
                      className="text-muted-foreground hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Package Name
                      </label>
                      <Input
                        placeholder="e.g., Gold Package"
                        value={pkg.name}
                        onChange={(e) =>
                          updatePackage(pkg.id, "name", e.target.value)
                        }
                      />
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 space-y-2">
                        <label className="text-sm font-medium">Price ($)</label>
                        <Input
                          type="number"
                          placeholder="e.g., 3500"
                          value={pkg.price}
                          onChange={(e) =>
                            updatePackage(pkg.id, "price", e.target.value)
                          }
                        />
                      </div>
                      <div className="w-40 space-y-2">
                        <label className="text-sm font-medium">
                          Price Type
                        </label>
                        <Select
                          value={pkg.priceType}
                          onValueChange={(v) =>
                            updatePackage(pkg.id, "priceType", v)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fixed">Fixed</SelectItem>
                            <SelectItem value="starting_at">
                              Starting At
                            </SelectItem>
                            <SelectItem value="per_hour">Per Hour</SelectItem>
                            <SelectItem value="per_plate">Per Plate</SelectItem>
                            <SelectItem value="custom">Custom</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Description</label>
                    <textarea
                      className="min-h-[80px] w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="What's included in this package?"
                      value={pkg.description}
                      onChange={(e) =>
                        updatePackage(pkg.id, "description", e.target.value)
                      }
                    />
                  </div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={pkg.featured}
                      onChange={(e) =>
                        updatePackage(pkg.id, "featured", e.target.checked)
                      }
                      className="h-4 w-4 rounded border"
                    />
                    <span className="text-sm">
                      Feature this package (highlight on your profile)
                    </span>
                  </label>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={addPackage}>
              <Plus className="mr-2 h-4 w-4" /> Add Another Package
            </Button>
            <Button onClick={handleSave}>Save All Packages</Button>
          </div>
        </>
      )}
    </div>
  );
}
