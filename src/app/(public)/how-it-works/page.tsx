import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Search,
  GitCompareArrows,
  MessageSquareQuote,
  CalendarCheck,
  UserPlus,
  ImagePlus,
  Bell,
  TrendingUp,
  ChevronDown,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Learn how MyBigFatIndianWedding helps couples find and book the perfect South Asian wedding vendors, and how vendors can grow their business on our platform.",
};

const coupleSteps = [
  {
    icon: Search,
    title: "Search",
    description:
      "Browse vendors by category, cultural specialty, location, and budget. Use filters to narrow down exactly what you need for your celebration.",
  },
  {
    icon: GitCompareArrows,
    title: "Compare",
    description:
      "View side-by-side comparisons of pricing, portfolios, reviews, and services. See transparent price ranges before reaching out.",
  },
  {
    icon: MessageSquareQuote,
    title: "Get Quotes",
    description:
      "Describe your event once and receive personalized quotes from multiple interested vendors. No more emailing back and forth.",
  },
  {
    icon: CalendarCheck,
    title: "Book",
    description:
      "Choose the perfect vendor with confidence. Read verified reviews from real couples, then book directly through the platform.",
  },
];

const vendorSteps = [
  {
    icon: UserPlus,
    title: "Sign Up",
    description:
      "Create your free vendor account in minutes. Choose your category, cultural specialties, and service areas.",
  },
  {
    icon: ImagePlus,
    title: "Create Your Profile",
    description:
      "Showcase your best work with portfolio images, list your services and pricing, and highlight your cultural expertise.",
  },
  {
    icon: Bell,
    title: "Receive Leads",
    description:
      "Get notified when couples in your area are looking for your services. Respond to quote requests with personalized proposals.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Business",
    description:
      "Build your reputation with verified reviews, track your performance with analytics, and expand your reach to new couples.",
  },
];

const faqs = [
  {
    question: "Is MyBigFatIndianWedding free for couples?",
    answer:
      "Yes, the platform is completely free for couples. You can browse vendors, compare pricing, read reviews, request quotes, and use our budget calculator at no cost.",
  },
  {
    question: "How do I know the reviews are real?",
    answer:
      "All reviews on MyBigFatIndianWedding are from verified couples who booked vendors through our platform or provided proof of their event. We have a strict no-fake-reviews policy and actively moderate all submissions.",
  },
  {
    question: "Can I find vendors for my specific cultural tradition?",
    answer:
      "Absolutely. Our platform supports over 21 cultural traditions including Punjabi, Gujarati, Tamil, Bengali, Pakistani, and many more. You can filter vendors by cultural specialty to find professionals who understand and celebrate your traditions.",
  },
  {
    question: "How quickly will I receive quotes from vendors?",
    answer:
      "Most vendors respond to quote requests within 24-48 hours. Premium and Elite vendors often respond even faster. You can request quotes from multiple vendors simultaneously to compare options.",
  },
  {
    question: "Is it free for vendors to list their business?",
    answer:
      "Yes, we offer a free tier that includes a basic profile, 5 portfolio images, and 3 quote responses per month. For vendors who want more visibility and features, we offer affordable paid plans starting at $29/month.",
  },
  {
    question: "What types of vendors can join the platform?",
    answer:
      "We support 17 vendor categories including photographers, caterers, decorators, DJs, makeup artists, mehndi artists, priests, wedding planners, invitation designers, bridal wear, baraat services, cake makers, lighting companies, venues, photo booths, choreographers, and live musicians.",
  },
  {
    question: "Do you cover all areas in the United States?",
    answer:
      "We have vendors in 50+ cities across the US, with the strongest presence in areas with large South Asian communities including the NY/NJ metro area, Houston, Dallas, Chicago, Bay Area, Los Angeles, Atlanta, and Washington DC.",
  },
  {
    question: "Can I plan a multi-day wedding on this platform?",
    answer:
      "Yes! We understand South Asian weddings often span multiple days and ceremonies. You can search for vendors who offer packages for complete multi-day celebrations, or book different vendors for individual events like Mehndi, Sangeet, and the wedding ceremony.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50 px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            How{" "}
            <span className="bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
              MyBigFatIndianWedding
            </span>{" "}
            Works
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Whether you are a couple planning your dream celebration or a vendor
            looking to grow your business, we make the process simple and
            transparent.
          </p>
        </div>
      </section>

      {/* For Couples */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-rose-100 px-4 py-1 text-sm font-medium text-rose-700">
              For Couples
            </span>
            <h2 className="mt-4 text-3xl font-bold">
              Find Your Perfect Vendors in 4 Simple Steps
            </h2>
            <p className="mt-2 text-muted-foreground">
              From search to booking, we make planning your South Asian wedding
              effortless.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coupleSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Card key={i} className="relative overflow-hidden">
                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-600">
                    {i + 1}
                  </div>
                  <CardContent className="p-6 pt-8">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link href="/vendors">
              <Button size="lg">
                Start Searching Vendors
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* For Vendors */}
      <section className="bg-muted/50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-amber-100 px-4 py-1 text-sm font-medium text-amber-700">
              For Vendors
            </span>
            <h2 className="mt-4 text-3xl font-bold">
              Grow Your Wedding Business in 4 Steps
            </h2>
            <p className="mt-2 text-muted-foreground">
              Join the largest marketplace for South Asian wedding professionals
              and reach thousands of couples.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {vendorSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Card key={i} className="relative overflow-hidden">
                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-600">
                    {i + 1}
                  </div>
                  <CardContent className="p-6 pt-8">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/auth/signup/vendor">
              <Button size="lg">
                List Your Business — Free
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline">
                View Pricing Plans
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
            <p className="mt-2 text-muted-foreground">
              Everything you need to know about using MyBigFatIndianWedding
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq, i) => (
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
    </div>
  );
}
