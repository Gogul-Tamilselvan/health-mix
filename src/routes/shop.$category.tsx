import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/shop/PageShell";
import { ProductCard } from "@/components/shop/ProductCard";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { getCategory, productsInCategory } from "@/lib/store/catalog";
import type { CategorySlug } from "@/lib/store/types";

type CategoryLoader = { category: { slug: CategorySlug; name: string; emoji: string; blurb: string } };

export const Route = createFileRoute("/shop/$category")({
  loader: ({ params }) => {
    const c = getCategory(params.category);
    if (!c) throw notFound();
    return { category: c };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.category.name} — Poushtiq Health Mixes` },
          { name: "description", content: loaderData.category.blurb },
          { property: "og:title", content: `${loaderData.category.name} — Poushtiq` },
          { property: "og:description", content: loaderData.category.blurb },
        ]
      : [{ title: "Not found" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <PageShell>
      <div className="mx-auto max-w-lg py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">Category not found</h1>
        <p className="mt-2 text-muted-foreground">Try browsing all products instead.</p>
      </div>
    </PageShell>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData() as CategoryLoader;
  const items = productsInCategory(category.slug);
  return (
    <PageShell>
      <section className="bg-hero py-14">
        <div className="mx-auto max-w-[1440px] px-6">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Shop", to: "/shop" }, { label: category.name }]} />
          <div className="mt-4 flex items-center gap-4">
            <span className="text-5xl">{category.emoji}</span>
            <div>
              <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{category.name}</h1>
              <p className="mt-2 max-w-xl text-muted-foreground">{category.blurb}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => (<ProductCard key={p.slug} product={p} />))}
        </div>
      </section>
    </PageShell>
  );
}