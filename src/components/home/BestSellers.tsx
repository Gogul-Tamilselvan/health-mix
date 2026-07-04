import { Link } from "@tanstack/react-router";
import { products } from "@/lib/store/catalog";
import { SectionHeader } from "./ShopByGoal";
import { ProductCard } from "@/components/shop/ProductCard";

export function BestSellers() {
  const featured = products.filter((p) => p.tag).slice(0, 4);
  return (
    <section id="shop" className="mx-auto max-w-[1440px] px-6 py-20">
      <div className="flex items-end justify-between gap-6 flex-wrap">
        <div className="max-w-xl">
          <SectionHeader eyebrow="Bestsellers" title="Loved by 25,000+ families" center={false} />
        </div>
        <Link to="/shop" className="text-sm font-medium text-primary hover:underline">
          View all products →
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}