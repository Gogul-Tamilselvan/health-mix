import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageShell } from "@/components/shop/PageShell";
import { ProductCard } from "@/components/shop/ProductCard";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { categories, products } from "@/lib/store/catalog";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Health Mixes — Poushtiq" },
      { name: "description", content: "Browse Poushtiq's full range of premium Ayurvedic health mix powders — kids growth, women's wellness, diabetic care, immunity and more." },
      { property: "og:title", content: "Shop All Health Mixes — Poushtiq" },
      { property: "og:description", content: "Traditional, stone-ground Indian health mixes. 100% natural, doctor-formulated." },
    ],
  }),
  component: ShopIndex,
});

function ShopIndex() {
  const [sort, setSort] = useState<"popular" | "priceAsc" | "priceDesc" | "rating">("popular");
  const [maxPrice, setMaxPrice] = useState<number>(1000);

  const sorted = useMemo(() => {
    const filtered = products.filter((p) => p.price <= maxPrice);
    const list = [...filtered];
    switch (sort) {
      case "priceAsc": return list.sort((a, b) => a.price - b.price);
      case "priceDesc": return list.sort((a, b) => b.price - a.price);
      case "rating": return list.sort((a, b) => b.rating - a.rating);
      default: return list.sort((a, b) => b.reviews - a.reviews);
    }
  }, [sort, maxPrice]);

  return (
    <PageShell>
      <section className="bg-hero py-14">
        <div className="mx-auto max-w-[1440px] px-6">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Shop" }]} />
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            All Health Mixes
          </h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Every Poushtiq blend is stone-ground in Coimbatore from whole ingredients. Pick by goal, or by taste.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="lg:sticky lg:top-24 h-fit">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-earth">Shop by goal</h3>
            <ul className="mt-4 space-y-1.5">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/shop/$category"
                    params={{ category: c.slug }}
                    className="flex items-center gap-2 rounded-full px-3 py-2 text-sm text-foreground/80 hover:bg-secondary hover:text-primary"
                  >
                    <span>{c.emoji}</span> {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-border p-4">
              <label className="text-xs font-semibold uppercase tracking-wider text-earth">Max price</label>
              <input
                type="range" min={200} max={1200} step={50} value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-primary"
              />
              <div className="mt-1 font-num text-sm">Up to ₹{maxPrice}</div>
            </div>
          </aside>

          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{sorted.length} products</p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm"
              >
                <option value="popular">Most popular</option>
                <option value="rating">Top rated</option>
                <option value="priceAsc">Price: low to high</option>
                <option value="priceDesc">Price: high to low</option>
              </select>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {sorted.map((p) => (<ProductCard key={p.slug} product={p} />))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}