import { BudgetCalculator } from "@/components/budget/budget-calculator";

export const metadata = {
  title: "Budget Tracker | MyBigFatIndianWedding",
};

export default function BudgetPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Wedding Budget</h1>
        <p className="text-muted-foreground">
          Track your wedding expenses and stay on budget
        </p>
      </div>
      <BudgetCalculator />
    </div>
  );
}
