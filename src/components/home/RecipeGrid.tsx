import { Clock } from "lucide-react";
import { recipes } from "@/lib/home-data";
import { SectionHeader } from "./ShopByGoal";

export function RecipeGrid() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-24">
      <div className="flex items-end justify-between gap-6 flex-wrap">
        <div className="max-w-xl">
          <SectionHeader eyebrow="From the kitchen" title="Delicious ways to enjoy your mix" center={false} />
        </div>
        <a href="#" className="text-sm font-medium text-primary hover:underline">
          Browse all recipes →
        </a>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
        {recipes.map((r) => (
          <a
            key={r.name}
            href="#"
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={r.image}
                alt={r.name}
                loading="lazy"
                width={768}
                height={768}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <h3 className="font-display text-sm font-semibold leading-snug text-foreground">
                {r.name}
              </h3>
              <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                <Clock className="h-3 w-3" /> {r.time}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}