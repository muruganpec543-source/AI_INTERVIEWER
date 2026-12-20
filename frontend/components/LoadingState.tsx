export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-sm font-semibold text-ink/70" role="status">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-ink/20 border-t-coral" />
      {label}
    </div>
  );
}
