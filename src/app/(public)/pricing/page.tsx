import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SUBSCRIPTION_TIERS } from "@/lib/constants";
import { Check, ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Vendor Pricing Plans",
  description:
    "Choose the right plan for your wedding business. List your business for free or upgrade for more visibility, leads, and features on MyBigFatIndianWedding.",
};

const tiers = [
  {
    key: "free" as const,
    highlight: false,
    description: "Get started and test the waters",
  },
  {
    key: "basic" as const,
    highlight: false,
    description: "For vendors ready to grow",
  },
  {
    key: "premium" as const,
    highlight: true,
    description: "Best value for serious professionals",
  },
  {
    key: "elite" as const,
    highlight: false,
    description: "Maximum visibility and support",
  },
];

const comparisonFeatures = [
  {
    name: "Business Profile",
    free: true,
    basic: true,
    premium: true,
    elite: true,
  },
  {
    name: "Portfolio Images",
    free: "5",
    basic: "20",
    premium: "50",
    elite: "Unlimited",
  },
  {
    name: "Quote Responses / Month",
    free: "3",
    basic: "15",
    premium: "Unlimited",
    elite: "Unlimited",
  },
  {
    name: "Verification Badge",
    free: false,
    basic: "Basic",
    premium: "Premium",
    elite: "Elite",
  },
  {
    name: "Priority Support",
    free: false,
    basic: true,
    premium: true,
    elite: "Dedicated",
  },
  {
    name: "Featured in Category",
    free: false,
    basic: false,
    premium: true,
    elite: true,
  },
  {
    name: "Analytics Dashboard",
    free: false,
    basic: false,
    premium: true,
    elite: true,
  },
  {
    name: "Homepage Featured Spot",
    free: false,
    basic: false,
    premium: false,
    elite: true,
  },
  {
    name: "Priority Search Placement",
    free: false,
    basic: false,
    premium: false,
    elite: true,
  },
];

const pricingFaqs = [
  {
    question: "Can I try before I buy?",
    answer:
      "Absolutely! Our Free tier lets you create a profile, upload 5 portfolio images, and respond to 3 quotes per month at no cost. You can upgrade anytime when you are ready for more features.",
  },
  {
    question: "Can I change or cancel my plan at any time?",
    answer:
      "Yes. You can upgrade, downgrade, or cancel your subscription at any time. Changes take effect at the start of your next billing cycle. No long-term contracts or cancellation fees.",
  },
  {
    question: "How does billing work?",
    answer:
      "Plans are billed monthly. You can pay with any major credit card. We also offer annual billing with a 20% discount — contact us for details.",
  },
  {
    question: "What happens to my profile if I downgrade?",
    answer:
      "Your profile remains active. If you exceed the limits of your new plan (e.g., more images than allowed), your extra images will be hidden but not deleted. You can re-enable them by upgrading again.",
  },
  {
    question: "Do you take a commission on bookings?",
    answer:
      "No. We do not take any commission or percentage of your bookings. Your subscription fee is all you pay. What you earn from couples is 100% yours.",
  },
  {
    question: "Is there a discount for annual billing?",
    answer:
      "Yes, we offer a 20% discount when you pay annually. Contact our team for annual billing options and we will set it up for you.",
  },
];

function formatPrice(cents: number): string {
  if (cents === 0) return "Free";
  return `$${cents / 100}`;
}

export default function PricingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50 px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Simple, Transparent{" "}
            <span className="bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
              Pricing
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Start for free and upgrade as your business grows. No commissions on
            bookings, no hidden fees, no long-term contracts.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier) => {
              const data = SUBSCRIPTION_TIERS[tier.key];
              const isPopular = tier.highlight;

              return (
                <Card
                  key={tier.key}
                  className={`relative flex flex-col ${
                    isPopular
                      ? "border-2 border-primary shadow-lg"
                      : ""
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge>Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-xl">{data.name}</CardTitle>
                    <CardDescription>{tier.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">
                        {formatPrice(data.price)}
                      </span>
                      {data.price > 0 && (
                        <span className="text-muted-foreground">/mo</span>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-3">
                      {data.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link
                      href="/auth/signup/vendor"
                      className="w-full"
                    >
                      <Button
                        className="w-full"
                        variant={isPopular ? "default" : "outline"}
                        size="lg"
                      >
                        Get Started
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="bg-muted/50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-bold">
            Feature Comparison
          </h2>
          <p className="mt-2 text-center text-muted-foreground">
            See exactly what each plan includes
          </p>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="pb-4 text-left text-sm font-semibold">
                    Feature
                  </th>
                  {tiers.map((tier) => (
                    <th
                      key={tier.key}
                      className={`pb-4 text-center text-sm font-semibold ${
                        tier.highlight ? "text-primary" : ""
                      }`}
                    >
                      {SUBSCRIPTION_TIERS[tier.key].name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature) => (
                  <tr key={feature.name} className="border-b">
                    <td className="py-4 text-sm">{feature.name}</td>
                    {(["free", "basic", "premium", "elite"] as const).map(
                      (key) => {
                        const val = feature[key];
                        return (
                          <td key={key} className="py-4 text-center text-sm">
                            {val === true ? (
                              <Check className="mx-auto h-5 w-5 text-primary" />
                            ) : val === false ? (
                              <span className="text-muted-foreground">--</span>
                            ) : (
                              <span>{val}</span>
                            )}
                          </td>
                        );
                      }
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold">
            Pricing FAQ
          </h2>
          <p className="mt-2 text-center text-muted-foreground">
            Common questions about our vendor plans
          </p>

          <div className="mt-12 space-y-4">
            {pricingFaqs.map((faq, i) => (
              <details
                key={i}
                className="group rounded-lg border bg-card p-4 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-rose-600 to-amber-600 px-4 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold">
            Ready to Grow Your Wedding Business?
          </h2>
          <p className="mt-4 text-lg text-white/90">
            Join thousands of South Asian wedding vendors. Create your free
            profile today and start connecting with couples.
          </p>
          <div className="mt-8">
            <Link href="/auth/signup/vendor">
              <Button size="lg" variant="secondary">
                Get Started for Free
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
