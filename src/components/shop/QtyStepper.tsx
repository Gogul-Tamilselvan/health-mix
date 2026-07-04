import { Minus, Plus } from "lucide-react";

export function QtyStepper({
  value,
  onChange,
  min = 1,
  max = 20,
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-border bg-card">
      <button
        aria-label="Decrease"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-earth transition hover:text-primary disabled:opacity-40"
        disabled={value <= min}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-8 text-center font-num text-sm font-semibold">{value}</span>
      <button
        aria-label="Increase"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-earth transition hover:text-primary disabled:opacity-40"
        disabled={value >= max}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}