interface ScoreCardProps {
  label: string;
  score: number;
}

export function ScoreCard({ label, score }: ScoreCardProps) {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-semibold capitalize">{label.replaceAll("_", " ")}</span>
        <span className="font-bold">{Math.round(score)}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-ink/10">
        <div className="h-full rounded-full bg-coral" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}
