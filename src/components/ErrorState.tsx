interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-koinx-border bg-koinx-card px-6 py-16 text-center">
      <p className="text-koinx-red text-sm font-medium">Failed to load data</p>
      <p className="max-w-md text-sm text-koinx-muted">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-lg bg-koinx-blue px-5 py-2.5 text-sm font-medium text-white transition hover:bg-koinx-blue-dark focus:outline-none focus:ring-2 focus:ring-koinx-blue focus:ring-offset-2 focus:ring-offset-koinx-bg"
      >
        Try again
      </button>
    </div>
  );
}
