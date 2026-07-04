import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Heart, ShoppingBag, Truck, Leaf, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/shop/PageShell";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { ProductCard } from "@/components/shop/ProductCard";
import { QtyStepper } from "@/components/shop/QtyStepper";
import { RatingStars } from "@/components/shop/RatingStars";
import { getProduct, getCategory, getIngredient, inr, productsInCategory } from "@/lib/store/catalog";
import type { Product } from "@/lib/store/types";
import { useCart } from "@/lib/store/CartContext";
import { useWishlist } from "@/lib/store/WishlistContext";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return { product: p as Product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Poushtiq` },
          { name: "description", content: loaderData.product.shortDesc },
          { property: "og:title", content: `${loaderData.product.name} — Poushtiq` },
          { property: "og:description", content: loaderData.product.shortDesc },
          { property: "og:image", content: loaderData.product.image },
          { property: "og:type", content: "product" },
        ]
      : [{ title: "Product not found" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <PageShell>
      <div className="mx-auto max-w-lg py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">Product not found</h1>
        <Link to="/shop" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Browse all</Link>
      </div>
    </PageShell>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const cart = useCart();
  const wl = useWishlist();
  const category = getCategory(product.category);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [packIdx, setPackIdx] = useState(Math.min(1, product.packSizes.length - 1));
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"description" | "nutrition" | "ingredients" | "howto" | "faq">("description");
  const pack = product.packSizes[packIdx];
  const wished = wl.has(product.slug);

  const related = productsInCategory(product.category).filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <PageShell>
      <section className="mx-auto max-w-[1440px] px-6 pt-8">
        <Breadcrumb
          items={[
            { label: "Home", to: "/" },
            { label: "Shop", to: "/shop" },
            ...(category ? [{ label: category.name }] : []),
            { label: product.name },
          ]}
        />
      </section>
      <section className="mx-auto max-w-[1440px] grid gap-12 px-6 py-12 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl border border-border bg-beige">
            <img src={product.gallery[galleryIdx] ?? product.image} alt={product.name} className="aspect-square w-full object-cover" />
          </div>
          {product.gallery.length > 1 ? (
            <div className="mt-4 flex gap-3">
              {product.gallery.map((g, i) => (
                <button
                  key={i} onClick={() => setGalleryIdx(i)}
                  className={"h-20 w-20 overflow-hidden rounded-2xl border-2 " + (i === galleryIdx ? "border-primary" : "border-border")}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={g} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div>
          {product.tag ? (
            <span className="inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-earth" style={{ backgroundColor: "var(--turmeric)" }}>{product.tag}</span>
          ) : null}
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">{product.name}</h1>
          <div className="mt-3"><RatingStars value={product.rating} reviews={product.reviews} /></div>
          <p className="mt-4 text-muted-foreground leading-relaxed">{product.shortDesc}</p>

          <div className="mt-6 flex items-end gap-3">
            <span className="font-num text-3xl font-bold text-foreground">{inr(pack.price)}</span>
            <span className="font-num text-lg text-muted-foreground line-through">{inr(pack.mrp)}</span>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              Save {Math.round((1 - pack.price / pack.mrp) * 100)}%
            </span>
          </div>

          <div className="mt-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-earth">Pack size</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.packSizes.map((ps, i) => (
                <button
                  key={ps.grams} onClick={() => setPackIdx(i)}
                  className={"rounded-full border px-5 py-2 text-sm font-medium transition " + (i === packIdx ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/40")}
                >
                  {ps.grams}g · {inr(ps.price)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <QtyStepper value={qty} onChange={setQty} />
            <button
              onClick={() => { for (let i = 0; i < qty; i++) cart.add(product.slug, 1, pack.grams); toast.success(`Added ${product.name} to cart`); }}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-earth hover:shadow-lift"
            >
              <ShoppingBag className="h-4 w-4" /> Add to cart
            </button>
            <button
              onClick={() => { wl.toggle(product.slug); toast.success(wished ? "Removed from wishlist" : "Added to wishlist"); }}
              className="inline-flex items-center gap-2 rounded-full border border-earth/25 bg-card px-5 py-3.5 text-sm font-semibold text-earth hover:bg-secondary"
            >
              <Heart className={"h-4 w-4 " + (wished ? "fill-current text-primary" : "")} /> {wished ? "Saved" : "Wishlist"}
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[{ i: Leaf, t: "100% natural" }, { i: Truck, t: "Free above ₹499" }, { i: ShieldCheck, t: "FSSAI certified" }].map(({ i: Icon, t }) => (
              <div key={t} className="flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2.5 text-xs text-earth">
                <Icon className="h-4 w-4 text-primary" /> {t}
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-beige p-4 text-sm text-earth">
            <strong className="font-semibold">Key benefits:</strong>
            <ul className="mt-2 grid grid-cols-2 gap-y-1.5">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-primary" /> {b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-10">
        <div className="flex flex-wrap gap-2 border-b border-border">
          {([
            { k: "description", l: "Description" },
            { k: "nutrition", l: "Nutrition facts" },
            { k: "ingredients", l: "Ingredients" },
            { k: "howto", l: "How to use" },
            { k: "faq", l: "FAQ" },
          ] as const).map((t) => (
            <button
              key={t.k} onClick={() => setTab(t.k)}
              className={"-mb-px border-b-2 px-4 py-3 text-sm font-medium transition " + (tab === t.k ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}
            >
              {t.l}
            </button>
          ))}
        </div>
        <div className="prose prose-earth max-w-3xl pt-8 text-foreground/85">
          {tab === "description" && <p className="leading-relaxed">{product.longDesc}</p>}
          {tab === "nutrition" && (
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border"><th className="py-2 text-left font-display">Nutrient</th><th className="py-2 text-right font-display">Per 100g</th></tr>
              </thead>
              <tbody>
                {product.nutrition.map((n) => (
                  <tr key={n.label} className="border-b border-border/50">
                    <td className="py-2.5 text-foreground/80">{n.label}</td>
                    <td className="py-2.5 text-right font-num font-semibold">{n.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {tab === "ingredients" && (
            <div className="grid gap-3 sm:grid-cols-2">
              {product.ingredientSlugs.map((s) => {
                const ing = getIngredient(s);
                if (!ing) return null;
                return (
                  <Link key={s} to="/ingredients/$slug" params={{ slug: s }} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 hover:border-primary/40">
                    <img src={ing.image} alt={ing.name} className="h-14 w-14 rounded-xl object-cover" />
                    <div>
                      <p className="font-display text-sm font-semibold">{ing.name}</p>
                      <p className="text-xs text-muted-foreground">{ing.tagline}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
          {tab === "howto" && <p className="leading-relaxed">{product.howToUse}</p>}
          {tab === "faq" && (
            <div className="space-y-4">
              {product.faq.map((f, i) => (
                <div key={i}>
                  <p className="font-display text-base font-semibold text-foreground">{f.q}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {related.length ? (
        <section className="mx-auto max-w-[1440px] px-6 py-14">
          <h2 className="font-display text-2xl font-semibold">You may also like</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}