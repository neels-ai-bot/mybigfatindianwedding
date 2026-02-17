import { SignupForm } from "@/components/auth/signup-form";

export const metadata = {
  title: "Sign Up as a Couple | MyBigFatIndianWedding",
  description: "Create your account and start planning your South Asian wedding",
};

export default function CoupleSignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <SignupForm defaultRole="couple" />
    </div>
  );
}
