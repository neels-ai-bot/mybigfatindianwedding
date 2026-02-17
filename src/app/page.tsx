import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Camera,
  UtensilsCrossed,
  Flower2,
  Music,
  Sparkles,
  BookOpen,
  ClipboardList,
  Gem,
  Search,
  Star,
  MessageSquareQuote,
  ShieldCheck,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const categories = [
  { name: "Photography", slug: "photography", icon: Camera },
  { name: "Catering & Food", slug: "catering", icon: UtensilsCrossed },
  { name: "Decoration & Mandap", slug: "decoration-mandap", icon: Flower2 },
  { name: "DJ & Music", slug: "dj-music", icon: Music },
  { name: "Bridal Makeup", slug: "bridal-makeup", icon: Sparkles },
  { name: "Priests & Pandits", slug: "priests-pandits", icon: BookOpen },
  { name: "Wedding Planners", slug: "wedding-planners", icon: ClipboardList },
  { name: "Bridal Wear", slug: "bridal-wear", icon: Gem },
];

const steps = [
  {
    icon: Search,
    title: "Browse & Compare",
    description:
      "Search thousands of vendors by category, culture, location, and budget. Compare ratings, prices, and portfolios side by side.",
  },
  {
    icon: MessageSquareQuote,
    title: "Get Instant Quotes",
    description:
      "Describe what you need and receive personalized quotes from multiple vendors. No more emailing back and forth.",
  },
  {
    icon: ShieldCheck,
    title: "Book with Confidence",
    description:
      "Read verified reviews from real couples, see transparent pricing, and choose the perfect vendor for your celebration.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50 px-4 py-20 sm:py-32">
        <div className="relative mx-auto max-w-5xl text-center">
          <Badge variant="secondary" className="mb-4">
            The #1 South Asian Wedding Vendor Marketplace
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Find Perfect Vendors for Your{" "}
            <span className="bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
              Dream Wedding
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Compare pricing, read verified reviews, and get instant quotes from
            the best South Asian wedding vendors across the US. From Punjabi to
            Tamil, Hindu to Muslim — we&apos;ve got you covered.
          </p>

          {/* Search Bar */}
          <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="What are you looking for? (e.g., photographer)"
                className="h-12 w-full rounded-lg border bg-white pl-10 pr-4 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="City or State (e.g., Houston, TX)"
                className="h-12 w-full rounded-lg border bg-white px-4 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <Link href="/vendors">
              <Button size="lg" className="h-12 w-full px-8 sm:w-auto">
                Search
              </Button>
            </Link>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Popular: Photographers in NJ &middot; Caterers in Houston &middot;
            Mehndi Artists in Bay Area
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Browse by Category</h2>
            <p className="mt-2 text-muted-foreground">
              Find exactly the type of vendor you need for every part of your
              celebration
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link key={cat.slug} href={`/categories/${cat.slug}`}>
                  <Card className="group cursor-pointer transition-all hover:border-primary hover:shadow-md">
                    <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                      <div className="rounded-full bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <p className="font-medium">{cat.name}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link href="/categories">
              <Button variant="outline">
                View All 17 Categories
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted/50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="mt-2 text-muted-foreground">
              Plan your South Asian wedding in three simple steps
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="mt-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold">
              Why Couples Choose MyBigFatIndianWedding
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Star,
                title: "Verified Reviews",
                desc: "Real reviews from real couples. No fake reviews, no paid placements in results.",
              },
              {
                icon: MessageSquareQuote,
                title: "Transparent Pricing",
                desc: "See price ranges upfront. No more emailing 10 vendors just to get a ballpark.",
              },
              {
                title: "Cultural Expertise",
                desc: "Filter by Punjabi, Gujarati, Tamil, Bengali, Pakistani and more. Vendors who understand your traditions.",
                icon: CheckCircle,
              },
              {
                title: "Instant Quotes",
                desc: "Describe your event once, get multiple personalized quotes from vetted vendors.",
                icon: MessageSquareQuote,
              },
              {
                title: "Side-by-Side Compare",
                desc: "Compare up to 3 vendors on price, reviews, services, and more. Make informed decisions.",
                icon: CheckCircle,
              },
              {
                title: "Budget Calculator",
                desc: "South Asian wedding budget templates built for your specific tradition and guest count.",
                icon: CheckCircle,
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vendor CTA */}
      <section className="bg-gradient-to-r from-rose-600 to-amber-600 px-4 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold">Are You a Wedding Vendor?</h2>
          <p className="mt-4 text-lg text-white/90">
            Join thousands of South Asian wedding professionals. Get discovered
            by couples actively planning their celebrations. List your business
            for free.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/auth/signup/vendor">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                List Your Business — Free
              </Button>
            </Link>
            <Link href="/pricing">
              <Button
                size="lg"
                variant="outline"
                className="w-full border-white text-white hover:bg-white/10 sm:w-auto"
              >
                View Pricing Plans
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
            {[
              { value: "1,000+", label: "Verified Vendors" },
              { value: "50+", label: "Cities Covered" },
              { value: "17", label: "Vendor Categories" },
              { value: "21", label: "Cultural Traditions" },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
