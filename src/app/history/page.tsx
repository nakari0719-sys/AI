"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/ui/AppHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { PageLoader } from "@/components/ui/PageLoader";
import { PageShell } from "@/components/ui/PageShell";
import { ConversationList } from "@/features/conversations/components/ConversationList";
import { getConversations } from "@/features/conversations/services/conversationService";
import { useAuthUser } from "@/features/auth/hooks/useAuthUser";
import type { Conversation } from "@/types/conversation";

export default function HistoryPage() {
  const router = useRouter();
  const { user, isLoading } = useAuthUser();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (!user) {
      router.replace("/auth");
      return;
    }

    async function loadConversations() {
      if (!user) {
        return;
      }

      setIsFetching(true);
      setError("");

      try {
        const items = await getConversations(user.uid);
        setConversations(items);
      } catch {
        setError("履歴の読み込みに失敗しました。");
      } finally {
        setIsFetching(false);
      }
    }

    void loadConversations();
  }, [isLoading, router, user]);

  if (isLoading || isFetching) {
    return <PageLoader label="履歴を読み込んでいます" />;
  }

  if (!user) {
    return <PageLoader label="認証画面へ移動しています" />;
  }

  return (
    <PageShell>
      <AppHeader userEmail={user.email} />
      <main className="mx-auto min-h-[calc(100vh-64px)] w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">Review</p>
          <h1 className="mt-2 font-display text-4xl font-normal tracking-[-0.03em] text-ink">過去の質問</h1>
          <p className="mt-3 max-w-2xl text-body">保存した質問とAI回答を見返して、理解を定着させます。</p>
        </div>

        {error ? <ErrorMessage message={error} /> : null}
        {!error && conversations.length === 0 ? (
          <EmptyState title="まだ履歴がありません" description="チャット画面で質問すると、ここに復習用の履歴が表示されます。" />
        ) : (
          <ConversationList conversations={conversations} />
        )}
      </main>
    </PageShell>
  );
}
