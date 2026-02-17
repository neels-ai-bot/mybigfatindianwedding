import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, MessageSquareQuote } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "My Quotes | MyBigFatIndianWedding",
};

export default function CoupleQuotesPage() {
  // Placeholder - will fetch from Supabase when connected
  const quotes: {
    id: string;
    category: string;
    city: string;
    state: string;
    status: string;
    responses: number;
    created: string;
  }[] = [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Quote Requests</h1>
          <p className="text-muted-foreground">
            Manage your quote requests and view vendor responses
          </p>
        </div>
        <Link href="/dashboard/quotes/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" /> New Quote Request
          </Button>
        </Link>
      </div>

      {quotes.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
            <MessageSquareQuote className="h-12 w-12 text-muted-foreground" />
            <div>
              <h3 className="font-semibold">No quote requests yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Submit your first quote request and let vendors come to you with
                personalized pricing.
              </p>
            </div>
            <Link href="/dashboard/quotes/new">
              <Button>Request Your First Quote</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {quotes.map((quote) => (
            <Link key={quote.id} href={`/dashboard/quotes/${quote.id}`}>
              <Card className="transition-colors hover:bg-muted/50">
                <CardContent className="flex items-center justify-between p-4">
                  <div>
                    <p className="font-medium">{quote.category}</p>
                    <p className="text-sm text-muted-foreground">
                      {quote.city}, {quote.state} &middot; {quote.created}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">
                      {quote.responses} responses
                    </span>
                    <Badge
                      variant={
                        quote.status === "open" ? "default" : "secondary"
                      }
                    >
                      {quote.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
