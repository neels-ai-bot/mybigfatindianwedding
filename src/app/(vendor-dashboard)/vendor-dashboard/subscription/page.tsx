import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { SUBSCRIPTION_TIERS } from "@/lib/constants";

export const metadata = {
  title: "Subscription | MyBigFatIndianWedding",
};

export default function VendorSubscriptionPage() {
  const currentTier = "free";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Subscription</h1>
        <p className="text-muted-foreground">
          Upgrade your plan to get more leads and grow your business
        </p>
      </div>

      {/* Current Plan */}
      <Card>
        <CardContent className="flex items-center justify-between p-6">
          <div>
            <p className="text-sm text-muted-foreground">Current Plan</p>
            <p className="text-xl font-bold">Free</p>
          </div>
          <Badge>Active</Badge>
        </CardContent>
      </Card>

      {/* Plans Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(Object.entries(SUBSCRIPTION_TIERS) as [string, typeof SUBSCRIPTION_TIERS[keyof typeof SUBSCRIPTION_TIERS]][]).map(
          ([key, tier]) => (
            <Card
              key={key}
              className={
                key === "premium"
                  ? "border-primary shadow-md"
                  : ""
              }
            >
              <CardHeader>
                {key === "premium" && (
                  <Badge className="mb-2 w-fit">Most Popular</Badge>
                )}
                <CardTitle>{tier.name}</CardTitle>
                <div>
                  {tier.price === 0 ? (
                    <span className="text-3xl font-bold">Free</span>
                  ) : (
                    <>
                      <span className="text-3xl font-bold">
                        ${tier.price / 100}
                      </span>
                      <span className="text-muted-foreground">/mo</span>
                    </>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={key === currentTier ? "outline" : "default"}
                  disabled={key === currentTier}
                >
                  {key === currentTier
                    ? "Current Plan"
                    : key === "free"
                      ? "Downgrade"
                      : "Upgrade"}
                </Button>
              </CardContent>
            </Card>
          )
        )}
      </div>

      <p className="text-center text-sm text-muted-foreground">
        Stripe payment integration will be enabled once you add your Stripe
        credentials to .env.local
      </p>
    </div>
  );
}
