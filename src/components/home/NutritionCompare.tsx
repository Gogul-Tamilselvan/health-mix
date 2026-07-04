import { Check, X } from "lucide-react";
import { SectionHeader } from "./ShopByGoal";

const rows = [
  { label: "Protein per 30g serving", ours: "8.4 g", them: "2.1 g" },
  { label: "Dietary fibre", ours: "5.2 g", them: "0.8 g" },
  { label: "Iron (%RDA)", ours: "22%", them: "6%" },
  { label: "Calcium (%RDA)", ours: "18%", them: "4%" },
  { label: "Added sugar", ours: false, them: true },
  { label: "Artificial flavour", ours: false, them: true },
  { label: "Stone-ground milling", ours: true, them: false },
  { label: "Traditional recipe", ours: true, them: false },
];

export function NutritionCompare() {
  return (
    <section
      className="py-24"
      style={{ background: "var(--gradient-earth)" }}
    >
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader
          eyebrow="Nutrition, honestly"
          title="How we compare to commercial powders"
          sub="Lab tested. Nutrition facts printed exactly as measured."
        />
        <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
          <div className="grid grid-cols-[1.4fr_1fr_1fr]">
            <div className="p-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nutrient</div>
            <div
              className="p-5 text-center text-xs font-semibold uppercase tracking-wider text-primary-foreground"
              style={{ backgroundColor: "var(--primary)" }}
            >
              Poushtiq Mix
            </div>
            <div className="p-5 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Commercial powder
            </div>

            {rows.map((r, i) => (
              <div key={r.label} className="contents">
                <div className={`px-5 py-4 text-sm text-foreground/85 ${i % 2 ? "bg-beige/40" : ""}`}>
                  {r.label}
                </div>
                <div
                  className={`px-5 py-4 text-center font-num text-sm font-semibold text-primary ${
                    i % 2 ? "bg-primary/5" : "bg-primary/[0.03]"
                  }`}
                >
                  {typeof r.ours === "boolean" ? (
                    r.ours ? <Check className="mx-auto h-4 w-4" /> : <X className="mx-auto h-4 w-4 text-muted-foreground" />
                  ) : (
                    r.ours
                  )}
                </div>
                <div className={`px-5 py-4 text-center font-num text-sm text-muted-foreground ${i % 2 ? "bg-beige/40" : ""}`}>
                  {typeof r.them === "boolean" ? (
                    r.them ? <Check className="mx-auto h-4 w-4" /> : <X className="mx-auto h-4 w-4" />
                  ) : (
                    r.them
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}