import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquareQuote } from "lucide-react";

export const metadata = {
  title: "Leads | MyBigFatIndianWedding",
};

export default function VendorQuotesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Incoming Leads</h1>
        <p className="text-muted-foreground">
          Quote requests from couples looking for your services
        </p>
      </div>

      <div className="flex gap-2">
        <Badge variant="default">All</Badge>
        <Badge variant="outline">Open</Badge>
        <Badge variant="outline">Responded</Badge>
        <Badge variant="outline">Hired</Badge>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
          <MessageSquareQuote className="h-12 w-12 text-muted-foreground" />
          <div>
            <h3 className="font-semibold">No leads yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Complete your profile to start receiving quote requests from
              couples in your area. Leads will appear here as couples submit
              requests matching your categories and location.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
