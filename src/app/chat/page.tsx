"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/ui/AppHeader";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { PageLoader } from "@/components/ui/PageLoader";
import { PageShell } from "@/components/ui/PageShell";
import { ChatInput } from "@/features/chat/components/ChatInput";
import { StudyAnswer } from "@/features/chat/components/StudyAnswer";
import { saveConversation } from "@/features/conversations/services/conversationService";
import { useAuthUser } from "@/features/auth/hooks/useAuthUser";

const maxQuestionLength = 2000;

export default function ChatPage() {
  const router = useRouter();
  const { user, isLoading } = useAuthUser();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleAsk() {
    if (!user || isSubmitting) {
      return;
    }

    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      setError("質問を入力してください。");
      return;
    }

    if (trimmedQuestion.length > maxQuestionLength) {
      setError("質問は2000文字以内で入力してください。");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setAnswer("");

    try {
      const token = await user.getIdToken();
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ question: trimmedQuestion }),
      });

      const data = (await response.json()) as { answer?: unknown; error?: unknown };

      if (!response.ok) {
        throw new Error(typeof data.error === "string" ? data.error : "AI回答の取得に失敗しました。");
      }

      if (typeof data.answer !== "string") {
        throw new Error("AI回答の形式が正しくありません。");
      }

      await saveConversation(user.uid, {
        question: trimmedQuestion,
        answer: data.answer,
      });

      setAnswer(data.answer);
      setQuestion("");
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "予期しないエラーが発生しました。");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return <PageLoader label="ログイン状態を確認しています" />;
  }

  if (!user) {
    router.replace("/auth");
    return <PageLoader label="認証画面へ移動しています" />;
  }

  return (
    <PageShell>
      <AppHeader userEmail={user.email} />
      <main className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-5xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-xl bg-surface-dark p-6 text-on-dark shadow-soft sm:p-8">
          <p className="mb-3 text-sm font-medium text-on-dark-soft">AI</p>
          <h1 className="font-display text-4xl font-normal leading-tight tracking-[-0.03em] sm:text-5xl">
            今日は何を勉強しますか？
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-on-dark-soft">
            React、TypeScript、エラー文、コードの読み方などを質問できます。1回の質問と回答を、あとで復習できる履歴として保存します。
          </p>
        </section>

        {error ? <ErrorMessage message={error} /> : null}

        <StudyAnswer question={answer ? undefined : "質問を入力すると、ここにAIの回答が表示されます。"} answer={answer} />

        <section className="sticky bottom-0 -mx-4 border-t border-hairline bg-canvas/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="rounded-xl border border-hairline bg-surface-card p-3">
            <ChatInput
              value={question}
              maxLength={maxQuestionLength}
              isSubmitting={isSubmitting}
              onChange={setQuestion}
              onSubmit={handleAsk}
            />
            <div className="mt-3 flex items-center justify-between gap-3 text-sm text-muted">
              <span>{question.trim().length} / {maxQuestionLength}</span>
              <Button onClick={handleAsk} disabled={isSubmitting || !question.trim()}>
                {isSubmitting ? "送信中" : "送信"}
              </Button>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
