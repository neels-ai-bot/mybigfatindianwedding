import { SignupForm } from "@/components/auth/signup-form";

export const metadata = {
  title: "List Your Business | MyBigFatIndianWedding",
  description:
    "Join MyBigFatIndianWedding as a vendor and connect with couples planning South Asian weddings",
};

export default function VendorSignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <SignupForm defaultRole="vendor" />
    </div>
  );
}
