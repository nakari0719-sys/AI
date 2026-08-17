import Link from "next/link";
import type { Conversation } from "@/types/conversation";

type ConversationListProps = {
  conversations: Conversation[];
};

export function ConversationList({ conversations }: ConversationListProps) {
  return (
    <div className="grid gap-4">
      {conversations.map((conversation) => (
        <Link
          key={conversation.id}
          className="block rounded-xl border border-hairline bg-surface-card p-5 transition hover:border-primary hover:bg-surface-soft"
          href={`/history/${conversation.id}`}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <h2 className="text-lg font-medium leading-6 text-ink">{conversation.title}</h2>
            <time className="shrink-0 text-sm text-muted">{formatDate(conversation.updatedAt)}</time>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-body">{conversation.question}</p>
        </Link>
      ))}
    </div>
  );
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}
