interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="rounded-xl border border-coral/30 bg-coral/10 p-4 text-sm text-ink">
      <p>{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 font-bold underline underline-offset-4"
        >
          Try again
        </button>
      )}
    </div>
  );
}
