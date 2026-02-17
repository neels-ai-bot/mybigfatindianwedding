import { LoginForm } from "@/components/auth/login-form";

export const metadata = {
  title: "Sign In | MyBigFatIndianWedding",
  description: "Sign in to your MyBigFatIndianWedding account",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <LoginForm />
    </div>
  );
}
