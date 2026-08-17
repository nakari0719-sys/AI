"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { AppHeader } from "@/components/ui/AppHeader";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { PageLoader } from "@/components/ui/PageLoader";
import { PageShell } from "@/components/ui/PageShell";
import { ConversationDetail } from "@/features/conversations/components/ConversationDetail";
import {
  deleteConversation,
  getConversation,
} from "@/features/conversations/services/conversationService";
import { useAuthUser } from "@/features/auth/hooks/useAuthUser";
import type { Conversation } from "@/types/conversation";

export default function HistoryDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { user, isLoading } = useAuthUser();
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [isFetching, setIsFetching] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (!user) {
      router.replace("/auth");
      return;
    }

    async function loadConversation() {
      if (!user) {
        return;
      }

      setIsFetching(true);
      setError("");

      try {
        const item = await getConversation(user.uid, params.id);
        setConversation(item);
      } catch {
        setError("会話の読み込みに失敗しました。");
      } finally {
        setIsFetching(false);
      }
    }

    void loadConversation();
  }, [isLoading, params.id, router, user]);

  async function handleDelete() {
    if (!user || !conversation || isDeleting) {
      return;
    }

    setIsDeleting(true);
    setError("");

    try {
      await deleteConversation(user.uid, conversation.id);
      router.replace("/history");
    } catch {
      setError("削除に失敗しました。");
      setIsDeleting(false);
    }
  }

  if (isLoading || isFetching) {
    return <PageLoader label="会話を読み込んでいます" />;
  }

  if (!user) {
    return <PageLoader label="認証画面へ移動しています" />;
  }

  return (
    <PageShell>
      <AppHeader userEmail={user.email} />
      <main className="mx-auto min-h-[calc(100vh-64px)] w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link className="text-sm font-medium text-primary hover:text-primary-active" href="/history">
            履歴一覧へ戻る
          </Link>
          {conversation ? (
            <Button variant="secondary" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? "削除中" : "削除"}
            </Button>
          ) : null}
        </div>

        {error ? <ErrorMessage message={error} /> : null}
        {conversation ? (
          <ConversationDetail conversation={conversation} />
        ) : (
          <ErrorMessage message="会話が見つかりませんでした。" />
        )}
      </main>
    </PageShell>
  );
}
