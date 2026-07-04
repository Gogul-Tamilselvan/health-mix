import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { bestSellers } from "@/lib/home-data";
import { SectionHeader } from "./ShopByGoal";

export function BestSellers() {
  return (
    <section id="shop" className="mx-auto max-w-[1440px] px-6 py-20">
      <div className="flex items-end justify-between gap-6 flex-wrap">
        <div className="max-w-xl">
          <SectionHeader eyebrow="Bestsellers" title="Loved by 25,000+ families" center={false} />
        </div>
        <a href="#" className="text-sm font-medium text-primary hover:underline">
          View all products →
        </a>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {bestSellers.map((p) => (
          <article
            key={p.name}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="relative aspect-square overflow-hidden bg-beige">
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                width={768}
                height={768}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-earth"
                style={{ backgroundColor: "var(--turmeric)" }}
              >
                {p.tag}
              </span>
              <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <IconChip><Heart className="h-4 w-4" /></IconChip>
                <IconChip><Eye className="h-4 w-4" /></IconChip>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-1 text-xs">
                <Star className="h-3.5 w-3.5 fill-turmeric text-turmeric" style={{ fill: "var(--turmeric)", color: "var(--turmeric)" }} />
                <span className="font-num font-semibold text-foreground">{p.rating}</span>
                <span className="text-muted-foreground">({p.reviews})</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">{p.name}</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.benefits.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground"
                  >
                    {b}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex items-center justify-between pt-4">
                <div>
                  <span className="font-num text-lg font-bold text-foreground">₹{p.price}</span>
                  <span className="ml-2 font-num text-sm text-muted-foreground line-through">
                    ₹{p.strike}
                  </span>
                </div>
                <button
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-earth"
                  aria-label={`Add ${p.name} to cart`}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function IconChip({ children }: { children: React.ReactNode }) {
  return (
    <button className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-card/95 text-earth shadow-soft backdrop-blur transition hover:text-primary">
      {children}
    </button>
  );
}