import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/store/types";
import { inr } from "@/lib/store/catalog";
import { RatingStars } from "./RatingStars";
import { useCart } from "@/lib/store/CartContext";
import { useWishlist } from "@/lib/store/WishlistContext";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const wl = useWishlist();
  const wished = wl.has(product.slug);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-square overflow-hidden bg-beige"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.tag ? (
          <span
            className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-earth"
            style={{ backgroundColor: "var(--turmeric)" }}
          >
            {product.tag}
          </span>
        ) : null}
        <button
          type="button"
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          onClick={(e) => {
            e.preventDefault();
            wl.toggle(product.slug);
            toast.success(wished ? "Removed from wishlist" : "Added to wishlist");
          }}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-card/95 text-earth shadow-soft backdrop-blur transition hover:text-primary"
        >
          <Heart className={"h-4 w-4 " + (wished ? "fill-current text-primary" : "")} />
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <RatingStars value={product.rating} reviews={product.reviews} />
        <Link to="/product/$slug" params={{ slug: product.slug }} className="mt-1.5">
          <h3 className="font-display text-base font-semibold text-foreground line-clamp-1">{product.name}</h3>
        </Link>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {product.benefits.slice(0, 2).map((b) => (
            <span key={b} className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground">
              {b}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <div>
            <span className="font-num text-lg font-bold text-foreground">{inr(product.price)}</span>
            <span className="ml-2 font-num text-sm text-muted-foreground line-through">{inr(product.mrp)}</span>
          </div>
          <button
            onClick={() => {
              cart.add(product.slug, 1);
              toast.success(`Added ${product.name} to cart`);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-earth"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>
    </article>
  );
}