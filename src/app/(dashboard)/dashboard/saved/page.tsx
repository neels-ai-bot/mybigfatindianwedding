import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Saved Vendors | MyBigFatIndianWedding",
};

export default function SavedVendorsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Saved Vendors</h1>
        <p className="text-muted-foreground">
          Vendors you&apos;ve saved for quick access
        </p>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
          <Heart className="h-12 w-12 text-muted-foreground" />
          <div>
            <h3 className="font-semibold">No saved vendors yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Browse vendors and click the heart icon to save your favorites.
            </p>
          </div>
          <Link href="/vendors">
            <Button>Browse Vendors</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
