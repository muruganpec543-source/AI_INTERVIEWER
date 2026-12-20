import { Suspense } from "react";

import { AuthForm } from "@/components/AuthForm";

export default function SignupPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#F8FAFC]" />}>
      <AuthForm mode="signup" />
    </Suspense>
  );
}
