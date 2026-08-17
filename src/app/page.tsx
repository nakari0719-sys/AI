"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PageLoader } from "@/components/ui/PageLoader";
import { useAuthUser } from "@/features/auth/hooks/useAuthUser";

export default function HomePage() {
  const router = useRouter();
  const { user, isLoading } = useAuthUser();

  useEffect(() => {
    if (isLoading) {
      return;
    }

    router.replace(user ? "/chat" : "/auth");
  }, [isLoading, router, user]);

  return <PageLoader label="ログイン状態を確認しています" />;
}
