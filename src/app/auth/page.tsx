"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthForm } from "@/features/auth/components/AuthForm";
import { useAuthUser } from "@/features/auth/hooks/useAuthUser";
import { PageShell } from "@/components/ui/PageShell";

export default function AuthPage() {
  const router = useRouter();
  const { user, isLoading } = useAuthUser();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace("/chat");
    }
  }, [isLoading, router, user]);

  return (
    <PageShell>
      <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-12">
        <AuthForm />
      </main>
    </PageShell>
  );
}
