import type { Metadata } from "next";
import { Heart, Users, MapPin, Layers, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MyBigFatIndianWedding — the leading marketplace connecting South Asian couples with trusted wedding vendors across the United States.",
};

const stats = [
  { value: "1,000+", label: "Verified Vendors", icon: Users },
  { value: "50+", label: "Cities Covered", icon: MapPin },
  { value: "17", label: "Vendor Categories", icon: Layers },
  { value: "21", label: "Cultural Traditions", icon: Globe },
];

const team = [
  {
    name: "Coming Soon",
    role: "Founder & CEO",
    bio: "Passionate about making South Asian wedding planning stress-free and transparent.",
  },
  {
    name: "Coming Soon",
    role: "Head of Vendor Relations",
    bio: "Building strong partnerships with the best wedding professionals nationwide.",
  },
  {
    name: "Coming Soon",
    role: "Head of Product",
    bio: "Designing tools that help couples plan their dream celebrations with confidence.",
  },
  {
    name: "Coming Soon",
    role: "Head of Marketing",
    bio: "Connecting couples and vendors through storytelling and community building.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50 px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-1.5 text-sm font-medium text-rose-700">
            <Heart className="size-4 fill-rose-500 text-rose-500" />
            Our Mission
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Making South Asian Wedding Planning{" "}
            <span className="bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
              Transparent & Joyful
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            MyBigFatIndianWedding is the leading marketplace connecting South
            Asian couples with trusted wedding vendors across the United States.
            We believe every couple deserves transparent pricing, verified
            reviews, and vendors who truly understand their cultural traditions.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-bold">Our Story</h2>
              <Separator className="my-4 w-16 bg-rose-500" />
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Planning a South Asian wedding in the US has always been a
                  uniquely challenging experience. With multi-day celebrations
                  spanning various ceremonies — from Mehndi and Sangeet to the
                  wedding day itself — couples need vendors who understand the
                  rich cultural nuances of their traditions.
                </p>
                <p>
                  Yet the process of finding the right vendors has been
                  frustratingly opaque. Pricing is rarely listed upfront, forcing
                  couples to email dozens of vendors just to get a basic
                  estimate. Reviews are scattered and hard to verify. And finding
                  vendors who specialize in your specific cultural tradition
                  often means relying on word-of-mouth alone.
                </p>
                <p>
                  <strong className="text-foreground">
                    MyBigFatIndianWedding was founded to solve exactly this
                    problem.
                  </strong>{" "}
                  We built a platform where couples can browse vendors by
                  category, cultural specialty, and location — with transparent
                  pricing, verified reviews from real couples, and the ability to
                  get instant personalized quotes.
                </p>
                <p>
                  For vendors, we provide a powerful platform to showcase their
                  work, connect with the right couples, and grow their
                  businesses. Whether you are a photographer specializing in
                  Punjabi weddings or a caterer known for authentic South Indian
                  cuisine, our marketplace puts you in front of couples who are
                  actively searching for your expertise.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <Card className="border-rose-200 bg-rose-50/50">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-rose-700">Our Vision</h3>
                  <p className="mt-2 text-sm text-rose-600/80">
                    To be the most trusted destination for South Asian wedding
                    planning in North America — where every couple can find,
                    compare, and book exceptional vendors with confidence and
                    ease.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-amber-200 bg-amber-50/50">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-amber-700">Our Values</h3>
                  <ul className="mt-2 space-y-1 text-sm text-amber-600/80">
                    <li>Transparency in pricing and reviews</li>
                    <li>Cultural respect and understanding</li>
                    <li>Quality over quantity in vendor listings</li>
                    <li>Empowering small and family-run businesses</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted/50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-bold">
            MyBigFatIndianWedding by the Numbers
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-3xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Meet the Team</h2>
            <p className="mt-2 text-muted-foreground">
              The people behind MyBigFatIndianWedding
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Card key={i}>
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose-100 to-amber-100">
                    <Users className="h-8 w-8 text-rose-400" />
                  </div>
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm text-primary">{member.role}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
