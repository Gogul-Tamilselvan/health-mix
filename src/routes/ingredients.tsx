import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/shop/PageShell";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { ingredients } from "@/lib/store/catalog";

export const Route = createFileRoute("/ingredients")({
  head: () => ({
    meta: [
      { title: "Ingredient Stories — Poushtiq" },
      { name: "description", content: "Every grain, nut and spice we use — where it comes from, why we chose it, and how it's used in our mixes." },
      { property: "og:title", content: "Ingredient Stories — Poushtiq" },
      { property: "og:description", content: "14 traceable, whole ingredients. Nothing else." },
    ],
  }),
  component: IngredientsIndex,
});

function IngredientsIndex() {
  return (
    <PageShell>
      <section className="bg-hero py-14">
        <div className="mx-auto max-w-[1440px] px-6">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Ingredients" }]} />
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">Ingredient stories</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Every ingredient in a Poushtiq mix is traceable to a specific farm partner. Meet the ingredients.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 py-12">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {ingredients.map((ing) => (
            <Link
              key={ing.slug}
              to="/ingredients/$slug"
              params={{ slug: ing.slug }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="aspect-square overflow-hidden">
                <img src={ing.image} alt={ing.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-4">
                <h3 className="font-display text-base font-semibold">{ing.name}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{ing.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}