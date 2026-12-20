interface StepProgressProps {
  current: number;
  labels: string[];
}

export function StepProgress({ current, labels }: StepProgressProps) {
  return (
    <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Setup progress">
      {labels.map((label, index) => (
        <li
          key={label}
          className={`border-t-4 pt-2 text-xs font-semibold ${
            index + 1 <= current ? "border-coral text-ink" : "border-ink/15 text-ink/40"
          }`}
        >
          {index + 1}. {label}
        </li>
      ))}
    </ol>
  );
}
