import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { PageShell } from "@/components/shop/PageShell";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { EmptyState } from "@/components/shop/EmptyState";
import { ProductCard } from "@/components/shop/ProductCard";
import { useWishlist } from "@/lib/store/WishlistContext";
import { getProduct } from "@/lib/store/catalog";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — Poushtiq" },
      { name: "description", content: "Health mixes you're saving for later." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const wl = useWishlist();
  const items = wl.ids.map(getProduct).filter(Boolean) as ReturnType<typeof getProduct>[];
  return (
    <PageShell>
      <section className="mx-auto max-w-[1440px] px-6 py-10">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Wishlist" }]} />
        <h1 className="mt-4 font-display text-4xl font-semibold">Your wishlist</h1>
        <p className="mt-2 text-muted-foreground">Keep track of blends you'd like to try later.</p>

        {items.length === 0 ? (
          <div className="mt-12">
            <EmptyState
              icon={<Heart className="h-10 w-10" />}
              title="No favourites yet"
              description="Tap the heart on any product to save it here."
              cta={{ label: "Browse products", to: "/shop" }}
            />
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p) => p ? <ProductCard key={p.slug} product={p} /> : null)}
          </div>
        )}
        <Link to="/shop" className="sr-only">Shop</Link>
      </section>
    </PageShell>
  );
}