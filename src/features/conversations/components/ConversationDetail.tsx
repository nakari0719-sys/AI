import type { Conversation } from "@/types/conversation";

type ConversationDetailProps = {
  conversation: Conversation;
};

export function ConversationDetail({ conversation }: ConversationDetailProps) {
  return (
    <article className="space-y-5">
      <div>
        <p className="text-sm font-medium text-primary">Conversation</p>
        <h1 className="mt-2 font-display text-4xl font-normal leading-tight tracking-[-0.03em] text-ink">
          {conversation.title}
        </h1>
        <p className="mt-3 text-sm text-muted">{formatDateTime(conversation.createdAt)}</p>
      </div>

      <section className="rounded-xl border border-hairline bg-surface-card p-6">
        <p className="text-sm font-medium text-muted">質問</p>
        <p className="mt-3 whitespace-pre-wrap leading-7 text-body">{conversation.question}</p>
      </section>

      <section className="rounded-xl bg-surface-dark p-6 text-on-dark">
        <p className="text-sm font-medium text-on-dark-soft">AI回答</p>
        <div className="prose prose-invert mt-3 max-w-none whitespace-pre-wrap leading-7 text-on-dark prose-code:rounded prose-code:bg-surface-dark-elevated prose-code:px-1 prose-code:py-0.5 prose-code:font-mono">
          {conversation.answer}
        </div>
      </section>
    </article>
  );
}

function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
