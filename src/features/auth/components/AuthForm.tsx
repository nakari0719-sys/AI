"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Input } from "@/components/ui/Input";
import { auth } from "@/lib/firebase/auth";

type AuthMode = "login" | "register";

export function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    if (!email.trim() || !password) {
      setError("メールアドレスとパスワードを入力してください。");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      if (mode === "register") {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch {
      setError(mode === "register" ? "登録に失敗しました。" : "ログインに失敗しました。");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="grid w-full overflow-hidden rounded-xl border border-hairline bg-surface-card shadow-soft lg:grid-cols-[1fr_420px]">
      <div className="bg-surface-dark p-8 text-on-dark sm:p-10">
        <p className="text-sm font-medium text-on-dark-soft">Learning with AI</p>
        <h1 className="mt-4 font-display text-5xl font-normal leading-tight tracking-[-0.03em]">
          AI Study Assistant
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-on-dark-soft">
          分からないことを質問し、回答を保存して復習するための、プログラミング学習向けAIアシスタントです。
        </p>
        <div className="mt-8 rounded-lg bg-surface-dark-elevated p-5 font-mono text-sm leading-7 text-on-dark-soft">
          <p>Browser</p>
          <p>↓ Firebase ID Token</p>
          <p>Next.js Route Handler</p>
          <p>↓ OpenAI API</p>
          <p>Firestore History</p>
        </div>
      </div>

      <form className="space-y-5 p-6 sm:p-8" onSubmit={handleSubmit}>
        <div>
          <p className="text-sm font-medium text-primary">{mode === "login" ? "Login" : "Register"}</p>
          <h2 className="mt-2 font-display text-4xl font-normal tracking-[-0.03em] text-ink">
            {mode === "login" ? "ログイン" : "ユーザー登録"}
          </h2>
        </div>

        {error ? <ErrorMessage message={error} /> : null}

        <Input
          label="メールアドレス"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Input
          label="パスワード"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <Button className="w-full" disabled={isSubmitting} type="submit">
          {isSubmitting ? "処理中" : mode === "login" ? "ログイン" : "登録"}
        </Button>

        <button
          className="text-sm font-medium text-primary hover:text-primary-active"
          type="button"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError("");
          }}
        >
          {mode === "login" ? "新しく登録する" : "ログインに戻る"}
        </button>
      </form>
    </section>
  );
}
