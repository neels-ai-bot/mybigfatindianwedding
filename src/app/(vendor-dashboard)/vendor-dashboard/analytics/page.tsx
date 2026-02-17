import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Heart, MessageSquareQuote, TrendingUp } from "lucide-react";

export const metadata = {
  title: "Analytics | MyBigFatIndianWedding",
};

export default function VendorAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">
          Track how your profile is performing
        </p>
      </div>

      {/* Period Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Profile Views", value: "0", change: "+0%", icon: Eye, color: "blue" },
          { label: "Times Saved", value: "0", change: "+0%", icon: Heart, color: "rose" },
          { label: "Quote Requests", value: "0", change: "+0%", icon: MessageSquareQuote, color: "green" },
          { label: "Conversion Rate", value: "0%", change: "+0%", icon: TrendingUp, color: "purple" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
                <p className="mt-2 text-3xl font-bold">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Placeholder Charts */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Views Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 items-center justify-center rounded-lg bg-muted/50 text-muted-foreground">
            Chart will appear once you have profile views
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lead Sources</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg bg-muted/50 text-muted-foreground">
            Lead source data will appear once you start receiving leads
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
