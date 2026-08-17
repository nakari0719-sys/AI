type PageLoaderProps = {
  label: string;
};

export function PageLoader({ label }: PageLoaderProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4">
      <div className="rounded-xl border border-hairline bg-surface-card px-6 py-5 text-center shadow-soft">
        <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-hairline border-t-primary" />
        <p className="text-sm font-medium text-body">{label}</p>
      </div>
    </main>
  );
}
