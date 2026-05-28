export function Loader({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-koinx-blue border-t-transparent"
        role="status"
        aria-label={label}
      />
      <p className="text-sm text-koinx-muted">{label}</p>
    </div>
  );
}
