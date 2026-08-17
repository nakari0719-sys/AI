"use client";

import { Textarea } from "@/components/ui/Textarea";

type ChatInputProps = {
  value: string;
  maxLength: number;
  isSubmitting: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export function ChatInput({ value, maxLength, isSubmitting, onChange, onSubmit }: ChatInputProps) {
  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey) {
      return;
    }

    event.preventDefault();
    onSubmit();
  }

  return (
    <Textarea
      aria-label="質問"
      placeholder="質問を入力してください。例: ReactのuseStateを初心者向けに説明して"
      value={value}
      maxLength={maxLength}
      disabled={isSubmitting}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={handleKeyDown}
    />
  );
}
