import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Leaf, MapPin } from "lucide-react";
import { PageShell } from "@/components/shop/PageShell";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { ProductCard } from "@/components/shop/ProductCard";
import { getIngredient, productsUsingIngredient } from "@/lib/store/catalog";
import type { Ingredient } from "@/lib/store/types";

export const Route = createFileRoute("/ingredients/$slug")({
  loader: ({ params }) => {
    const i = getIngredient(params.slug);
    if (!i) throw notFound();
    return { ingredient: i as Ingredient };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.ingredient.name} — Poushtiq Ingredients` },
          { name: "description", content: loaderData.ingredient.tagline },
          { property: "og:title", content: `${loaderData.ingredient.name} — Poushtiq` },
          { property: "og:description", content: loaderData.ingredient.story },
          { property: "og:image", content: loaderData.ingredient.image },
        ]
      : [{ title: "Ingredient not found" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <PageShell>
      <div className="mx-auto max-w-lg py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">Ingredient not found</h1>
        <Link to="/ingredients" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">See all ingredients</Link>
      </div>
    </PageShell>
  ),
  component: IngredientDetail,
});

function IngredientDetail() {
  const { ingredient } = Route.useLoaderData() as { ingredient: Ingredient };
  const used = productsUsingIngredient(ingredient.slug);

  return (
    <PageShell>
      <section className="mx-auto max-w-[1440px] px-6 pt-8">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Ingredients", to: "/ingredients" }, { label: ingredient.name }]} />
      </section>
      <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-border bg-beige">
          <img src={ingredient.image} alt={ingredient.name} className="aspect-square w-full object-cover" />
        </div>
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Leaf className="h-3 w-3" /> Ingredient
          </span>
          <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight">{ingredient.name}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{ingredient.tagline}</p>
          <p className="mt-6 leading-relaxed text-foreground/85">{ingredient.story}</p>

          <div className="mt-8 rounded-3xl bg-beige p-6">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-earth">Benefits</h3>
            <ul className="mt-3 space-y-2">
              {ingredient.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-foreground/85">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" /> {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-3xl border border-border p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-earth"><MapPin className="h-4 w-4 text-primary" /> Sourcing</div>
            <p className="mt-2 text-sm text-foreground/85">{ingredient.sourcing}</p>
          </div>
        </div>
      </section>

      {used.length ? (
        <section className="mx-auto max-w-[1440px] px-6 py-14">
          <h2 className="font-display text-2xl font-semibold">Used in these mixes</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {used.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}