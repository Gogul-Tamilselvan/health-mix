import { ingredients } from "@/lib/store/catalog";
import { Link } from "@tanstack/react-router";
import { SectionHeader } from "./ShopByGoal";
import { ArrowRight } from "lucide-react";

export function IngredientShowcase() {
  return (
    <section id="ingredients" className="py-24">
      <div className="mx-auto max-w-[1440px] px-6">
        <SectionHeader
          eyebrow="Ingredient stories"
          title="14 whole ingredients. Nothing else."
          sub="Every grain, nut and spice is traceable to a single farm partner in Tamil Nadu."
        />
      </div>
      <div className="mt-14 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-5 px-6 pb-6 md:px-[max(1.5rem,calc((100vw-1400px)/2))]">
          {ingredients.map((ing) => (
            <Link
              to="/ingredients/$slug"
              params={{ slug: ing.slug }}
              key={ing.slug}
              className="group relative flex w-56 shrink-0 flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={ing.image}
                  alt={ing.name}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display text-base font-semibold text-foreground">{ing.name}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{ing.tagline}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
                  Learn more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}