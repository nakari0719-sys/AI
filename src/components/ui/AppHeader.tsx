"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase/auth";
import { Button } from "@/components/ui/Button";

type AppHeaderProps = {
  userEmail: string | null;
};

export function AppHeader({ userEmail }: AppHeaderProps) {
  const router = useRouter();

  async function handleLogout() {
    await signOut(auth);
    router.replace("/auth");
  }

  return (
    <header className="sticky top-0 z-20 border-b border-hairline bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-3" href="/chat">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-sm font-semibold text-on-dark">
            AI
          </span>
          <span className="font-display text-2xl font-medium tracking-[-0.02em] text-ink">
            AI Study Assistant
          </span>
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-medium text-body sm:flex">
          <Link className="hover:text-primary" href="/chat">チャット</Link>
          <Link className="hover:text-primary" href="/history">履歴</Link>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden max-w-40 truncate text-sm text-muted md:block">{userEmail}</span>
          <Button variant="secondary" onClick={handleLogout}>ログアウト</Button>
        </div>
      </div>
    </header>
  );
}
