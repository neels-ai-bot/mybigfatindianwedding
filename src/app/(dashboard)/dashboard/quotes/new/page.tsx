import { QuoteRequestForm } from "@/components/quotes/quote-request-form";

export const metadata = {
  title: "New Quote Request | MyBigFatIndianWedding",
};

export default function NewQuotePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Request a Quote</h1>
        <p className="text-muted-foreground">
          Describe what you need and receive personalized quotes from vetted
          vendors
        </p>
      </div>
      <QuoteRequestForm />
    </div>
  );
}
