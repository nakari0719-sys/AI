type ErrorMessageProps = {
  message: string;
};

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="rounded-lg border border-error/30 bg-error/10 px-4 py-3 text-sm font-medium text-error">
      {message}
    </div>
  );
}
