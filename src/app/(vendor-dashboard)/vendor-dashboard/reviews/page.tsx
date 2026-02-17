import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export const metadata = {
  title: "My Reviews | MyBigFatIndianWedding",
};

export default function VendorReviewsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Reviews</h1>
        <p className="text-muted-foreground">
          Reviews from couples who&apos;ve worked with you
        </p>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
          <Star className="h-12 w-12 text-muted-foreground" />
          <div>
            <h3 className="font-semibold">No reviews yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Reviews will appear here as couples leave feedback after their
              events. Great service leads to great reviews!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
