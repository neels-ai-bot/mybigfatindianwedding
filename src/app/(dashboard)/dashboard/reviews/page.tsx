import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "My Reviews | MyBigFatIndianWedding",
};

export default function CoupleReviewsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Reviews</h1>
        <p className="text-muted-foreground">
          Reviews you&apos;ve written for vendors
        </p>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
          <Star className="h-12 w-12 text-muted-foreground" />
          <div>
            <h3 className="font-semibold">No reviews yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              After working with a vendor, share your experience to help other
              couples.
            </p>
          </div>
          <Link href="/vendors">
            <Button>Find Vendors to Review</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
