import { Star } from "lucide-react";

export function RatingStars({ value, reviews }: { value: number; reviews?: number }) {
  return (
    <div className="flex items-center gap-1 text-xs">
      <Star className="h-3.5 w-3.5" style={{ fill: "var(--turmeric)", color: "var(--turmeric)" }} />
      <span className="font-num font-semibold text-foreground">{value.toFixed(1)}</span>
      {reviews !== undefined ? (
        <span className="text-muted-foreground">({reviews.toLocaleString("en-IN")})</span>
      ) : null}
    </div>
  );
}