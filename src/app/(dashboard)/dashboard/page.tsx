import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MessageSquareQuote, DollarSign, Star } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Dashboard | MyBigFatIndianWedding",
};

export default function CoupleDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome Back!</h1>
        <p className="text-muted-foreground">
          Here&apos;s an overview of your wedding planning progress
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-rose-100 p-3">
              <Heart className="h-5 w-5 text-rose-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">0</p>
              <p className="text-sm text-muted-foreground">Saved Vendors</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-blue-100 p-3">
              <MessageSquareQuote className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">0</p>
              <p className="text-sm text-muted-foreground">Active Quotes</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-green-100 p-3">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">$0</p>
              <p className="text-sm text-muted-foreground">Budget Remaining</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-amber-100 p-3">
              <Star className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">0</p>
              <p className="text-sm text-muted-foreground">Reviews Written</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Link href="/vendors">
            <Button>Find Vendors</Button>
          </Link>
          <Link href="/dashboard/quotes/new">
            <Button variant="outline">Request a Quote</Button>
          </Link>
          <Link href="/dashboard/budget">
            <Button variant="outline">Manage Budget</Button>
          </Link>
          <Link href="/budget-calculator">
            <Button variant="outline">Budget Calculator</Button>
          </Link>
        </CardContent>
      </Card>

      {/* Getting Started */}
      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { text: "Browse and save vendors you like", href: "/vendors" },
            { text: "Set up your wedding budget", href: "/dashboard/budget" },
            {
              text: "Request your first quote",
              href: "/dashboard/quotes/new",
            },
            {
              text: "Complete your profile",
              href: "/dashboard/profile",
            },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                {i + 1}
              </div>
              <span className="text-sm">{item.text}</span>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
