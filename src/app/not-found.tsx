import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <div className="mx-auto max-w-md">
        <p className="text-8xl font-bold text-primary/20">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-muted-foreground">
          Sorry, we could not find the page you are looking for. It may have
          been moved, deleted, or the URL might be incorrect.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link href="/vendors">
            <Button size="lg">
              <Search className="mr-2 h-4 w-4" />
              Search Vendors
            </Button>
          </Link>
          <Link href="/">
            <Button size="lg" variant="outline">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
