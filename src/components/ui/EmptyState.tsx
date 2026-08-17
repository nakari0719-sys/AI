type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-hairline bg-surface-card p-8 text-center">
      <h2 className="font-display text-3xl font-normal tracking-[-0.02em] text-ink">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-body">{description}</p>
    </div>
  );
}
