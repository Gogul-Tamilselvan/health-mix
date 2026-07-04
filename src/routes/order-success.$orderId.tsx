import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2, Package, Truck } from "lucide-react";
import { PageShell } from "@/components/shop/PageShell";
import { inr } from "@/lib/store/catalog";
import type { Order } from "@/lib/store/types";

export const Route = createFileRoute("/order-success/$orderId")({
  head: () => ({
    meta: [
      { title: "Order confirmed — Poushtiq" },
      { name: "description", content: "Your order has been placed successfully." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderSuccessPage,
});

function OrderSuccessPage() {
  const { orderId } = Route.useParams();
  let order: Order | null = null;
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(`poushtiq.order.${orderId}`) : null;
    if (raw) order = JSON.parse(raw) as Order;
  } catch { /* ignore */ }

  if (!order) {
    return (
      <PageShell>
        <div className="mx-auto max-w-lg px-6 py-24 text-center">
          <h1 className="font-display text-3xl font-semibold">Order not found</h1>
          <p className="mt-2 text-muted-foreground">We couldn't find order {orderId}.</p>
          <Link to="/" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Back to home</Link>
        </div>
      </PageShell>
    );
  }

  const eta = new Date(order.createdAt + 4 * 24 * 3600 * 1000);

  return (
    <PageShell>
      <section className="mx-auto max-w-2xl px-6 py-16">
        <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-lift">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-semibold">Thank you, your order is confirmed</h1>
          <p className="mt-2 text-muted-foreground">Order <span className="font-num font-semibold text-foreground">{order.id}</span></p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <InfoTile icon={Package} title="Shipping to" body={`${order.address.fullName}, ${order.address.city}, ${order.address.state} · ${order.address.pincode}`} />
            <InfoTile icon={Truck} title="Estimated delivery" body={eta.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })} />
          </div>

          <div className="mt-8 rounded-2xl bg-beige p-5 text-left">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-earth">Items</h3>
            <ul className="mt-3 divide-y divide-border/70">
              {order.items.map((it) => (
                <li key={`${it.productId}-${it.grams}`} className="flex items-center gap-3 py-3">
                  <img src={it.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                  <div className="flex-1 text-sm"><p className="font-medium">{it.name}</p><p className="text-xs text-muted-foreground">{it.grams}g × {it.qty}</p></div>
                  <div className="font-num text-sm font-semibold">{inr(it.price * it.qty)}</div>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between border-t border-border/70 pt-3">
              <span className="font-semibold">Total paid</span>
              <span className="font-num text-lg font-bold text-primary">{inr(order.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-earth">Continue shopping</Link>
            <Link to="/account" className="inline-flex rounded-full border border-earth/25 bg-card px-6 py-3 text-sm font-semibold text-earth hover:bg-secondary">View orders</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function InfoTile({ icon: Icon, title, body }: { icon: React.ElementType; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-border bg-beige/50 p-4 text-left">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-earth"><Icon className="h-4 w-4 text-primary" /> {title}</div>
      <p className="mt-1.5 text-sm">{body}</p>
    </div>
  );
}

// silence unused-import linter for symmetry with existing routes
void notFound;