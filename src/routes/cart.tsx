import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingBag, Tag, Trash2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/shop/PageShell";
import { EmptyState } from "@/components/shop/EmptyState";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { QtyStepper } from "@/components/shop/QtyStepper";
import { useCart } from "@/lib/store/CartContext";
import { getProduct, inr, FREE_SHIPPING_THRESHOLD } from "@/lib/store/catalog";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Poushtiq" },
      { name: "description", content: "Review items in your Poushtiq cart before checkout." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const cart = useCart();
  const navigate = useNavigate();
  const [code, setCode] = useState("");

  if (cart.items.length === 0) {
    return (
      <PageShell>
        <div className="mx-auto max-w-[1440px] px-6 py-16">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
          <div className="mt-10">
            <EmptyState
              icon={<ShoppingBag className="h-10 w-10" />}
              title="Your cart is empty"
              description="Discover our stone-ground health mixes and add a few to your cart."
              cta={{ label: "Browse the shop", to: "/shop" }}
            />
          </div>
        </div>
      </PageShell>
    );
  }

  const toFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - (cart.subtotal - cart.discount));

  return (
    <PageShell>
      <section className="mx-auto max-w-[1440px] px-6 py-10">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
        <h1 className="mt-4 font-display text-4xl font-semibold">Your cart</h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cart.items.map((it) => {
              const p = getProduct(it.productId);
              if (!p) return null;
              const pack = p.packSizes.find((ps) => ps.grams === it.grams) ?? p.packSizes[0];
              return (
                <div key={`${it.productId}-${it.grams}`} className="flex gap-4 rounded-3xl border border-border bg-card p-4">
                  <Link to="/product/$slug" params={{ slug: p.slug }} className="shrink-0">
                    <img src={p.image} alt={p.name} className="h-28 w-28 rounded-2xl object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link to="/product/$slug" params={{ slug: p.slug }}>
                          <h3 className="font-display text-base font-semibold hover:text-primary">{p.name}</h3>
                        </Link>
                        <p className="mt-1 text-xs text-muted-foreground">{it.grams}g pack · {inr(pack.price)} each</p>
                      </div>
                      <button onClick={() => cart.remove(p.slug, it.grams)} aria-label="Remove" className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <QtyStepper value={it.qty} onChange={(n) => cart.setQty(p.slug, it.grams, n)} />
                      <div className="font-num text-lg font-bold">{inr(pack.price * it.qty)}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-soft lg:sticky lg:top-24">
            <h3 className="font-display text-lg font-semibold">Order summary</h3>

            {toFreeShipping > 0 ? (
              <p className="mt-3 rounded-2xl bg-beige px-4 py-2.5 text-xs text-earth">
                Add {inr(toFreeShipping)} more for <strong>free shipping</strong>.
              </p>
            ) : (
              <p className="mt-3 rounded-2xl bg-primary/10 px-4 py-2.5 text-xs text-primary">
                You've unlocked free shipping.
              </p>
            )}

            <div className="mt-5 space-y-2 text-sm">
              <Row label="Subtotal" value={inr(cart.subtotal)} />
              {cart.discount ? <Row label="Discount" value={`− ${inr(cart.discount)}`} accent /> : null}
              <Row label="Shipping" value={cart.shipping === 0 ? "Free" : inr(cart.shipping)} />
              <div className="my-3 h-px bg-border" />
              <Row label="Total" value={inr(cart.total)} bold />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const r = cart.applyCoupon(code);
                r.ok ? toast.success(r.message) : toast.error(r.message);
              }}
              className="mt-5 flex gap-2"
            >
              <div className="flex-1 rounded-full border border-border bg-card px-3 flex items-center gap-2">
                <Tag className="h-3.5 w-3.5 text-muted-foreground" />
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Try POUSHTIQ10"
                  className="w-full bg-transparent py-2.5 text-sm outline-none"
                />
              </div>
              <button type="submit" className="rounded-full bg-earth px-4 py-2.5 text-xs font-semibold text-cream hover:bg-foreground">Apply</button>
            </form>
            {cart.coupon ? (
              <button onClick={cart.removeCoupon} className="mt-2 text-xs text-muted-foreground hover:text-destructive">Remove coupon</button>
            ) : null}

            <button
              onClick={() => navigate({ to: "/checkout" })}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-earth"
            >
              Checkout <ArrowRight className="h-4 w-4" />
            </button>
            <Link to="/shop" className="mt-3 block text-center text-xs text-muted-foreground hover:text-primary">Continue shopping</Link>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}

function Row({ label, value, bold, accent }: { label: string; value: string; bold?: boolean; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className={"text-muted-foreground " + (bold ? "text-foreground font-semibold" : "")}>{label}</span>
      <span className={"font-num " + (bold ? "text-lg font-bold text-foreground" : "font-semibold ") + (accent ? " text-primary" : "")}>{value}</span>
    </div>
  );
}