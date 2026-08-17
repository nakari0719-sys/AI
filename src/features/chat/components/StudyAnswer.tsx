type StudyAnswerProps = {
  question?: string;
  answer: string;
};

export function StudyAnswer({ question, answer }: StudyAnswerProps) {
  if (!answer) {
    return (
      <section className="rounded-xl border border-hairline bg-surface-card p-6 sm:p-8">
        <p className="text-sm font-medium text-muted">AI</p>
        <p className="mt-3 text-body">{question}</p>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <article className="rounded-xl border border-hairline bg-canvas p-6 sm:p-8">
        <p className="text-sm font-medium text-primary">AI回答</p>
        <div className="prose prose-stone mt-4 max-w-none whitespace-pre-wrap leading-7 text-body prose-code:rounded prose-code:bg-surface-card prose-code:px-1 prose-code:py-0.5 prose-code:font-mono prose-code:text-ink">
          {answer}
        </div>
      </article>
    </section>
  );
}
