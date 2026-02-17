import { BudgetCalculator } from "@/components/budget/budget-calculator";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = {
  title: "South Asian Wedding Budget Calculator | MyBigFatIndianWedding",
  description:
    "Plan your South Asian wedding budget with our free calculator. Pre-built templates for Hindu, Sikh, Muslim, and Fusion weddings.",
};

export default function BudgetCalculatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">
          South Asian Wedding Budget Calculator
        </h1>
        <p className="mt-2 text-muted-foreground">
          Plan your budget with templates built specifically for South Asian
          weddings. Adjust categories, track spending, and stay on budget.
        </p>
      </div>

      <BudgetCalculator />

      <div className="mt-12 rounded-lg bg-muted/50 p-6 text-center">
        <h3 className="font-semibold">Want to save your budget?</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign up for free to save your budget, track actual spending, and link
          vendors to budget items.
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <Link href="/auth/signup/couple">
            <Button>Sign Up Free</Button>
          </Link>
          <Link href="/auth/login">
            <Button variant="outline">Sign In</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
