import { SignupForm } from "@/components/auth/signup-form";

export const metadata = {
  title: "Sign Up | MyBigFatIndianWedding",
  description: "Create your MyBigFatIndianWedding account",
};

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <SignupForm />
    </div>
  );
}
