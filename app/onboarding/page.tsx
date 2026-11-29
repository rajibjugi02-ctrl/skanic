import { Suspense } from "react";
import { OnboardingClient } from "@/components/auth/OnboardingClient";

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-sm text-slate-500">
          Memuat formulir biodata...
        </div>
      }
    >
      <OnboardingClient />
    </Suspense>
  );
}
