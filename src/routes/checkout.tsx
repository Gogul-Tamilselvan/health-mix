import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, CreditCard, Truck, Wallet, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/shop/PageShell";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { useCart } from "@/lib/store/CartContext";
import { useAuth } from "@/lib/store/AuthContext";
import { getProduct, inr } from "@/lib/store/catalog";
import type { Address, Order } from "@/lib/store/types";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().regex(/^[0-9+\- ]{8,15}$/, "Enter a valid phone number"),
  fullName: z.string().trim().min(2, "Enter your name").max(80),
  line1: z.string().trim().min(3, "Address is required").max(120),
  line2: z.string().trim().max(120).optional().or(z.literal("")),
  city: z.string().trim().min(2, "City is required").max(60),
  state: z.string().trim().min(2, "State is required").max(60),
  pincode: z.string().trim().regex(/^\d{5,6}$/, "Enter a valid pincode"),
  paymentMethod: z.enum(["cod", "card", "upi"]),
});
type Form = z.infer<typeof schema>;

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Poushtiq" },
      { name: "description", content: "Complete your Poushtiq order." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const cart = useCart();
  const auth = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: auth.user?.email ?? "",
      fullName: auth.user?.name ?? "",
      phone: "",
      line1: "", line2: "", city: "", state: "", pincode: "",
      paymentMethod: "cod",
    },
  });
  const paymentMethod = watch("paymentMethod");

  if (cart.items.length === 0) {
    return (
      <PageShell>
        <div className="mx-auto max-w-lg px-6 py-24 text-center">
          <h1 className="font-display text-3xl font-semibold">Nothing to checkout</h1>
          <p className="mt-2 text-muted-foreground">Your cart is empty.</p>
          <Link to="/shop" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Browse products</Link>
        </div>
      </PageShell>
    );
  }

  const onSubmit = handleSubmit((data) => {
    setSubmitting(true);
    const address: Address = {
      id: `a_${Math.random().toString(36).slice(2, 8)}`,
      fullName: data.fullName, phone: data.phone,
      line1: data.line1, line2: data.line2 || undefined,
      city: data.city, state: data.state, pincode: data.pincode,
    };
    const orderId = `POU-${Math.floor(100000 + Math.random() * 900000)}`;
    const order: Order = {
      id: orderId,
      createdAt: Date.now(),
      items: cart.items.map((it) => {
        const p = getProduct(it.productId)!;
        const pack = p.packSizes.find((ps) => ps.grams === it.grams) ?? p.packSizes[0];
        return { ...it, name: p.name, image: p.image, price: pack.price };
      }),
      subtotal: cart.subtotal, shipping: cart.shipping, discount: cart.discount, total: cart.total,
      address, paymentMethod: data.paymentMethod, status: "Processing",
    };
    if (auth.user) auth.addOrder(order);
    try { localStorage.setItem(`poushtiq.order.${orderId}`, JSON.stringify(order)); } catch { /* ignore */ }
    cart.clear();
    toast.success("Order placed!");
    setTimeout(() => navigate({ to: "/order-success/$orderId", params: { orderId } }), 300);
  });

  return (
    <PageShell>
      <section className="mx-auto max-w-[1440px] px-6 py-10">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
        <h1 className="mt-4 font-display text-4xl font-semibold">Checkout</h1>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-turmeric/20 px-4 py-2 text-xs font-medium text-earth" style={{ backgroundColor: "color-mix(in oklab, var(--turmeric) 20%, transparent)" }}>
          <ShieldAlert className="h-3.5 w-3.5" />
          Demo checkout — no real payment is taken.
        </div>

        <form onSubmit={onSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="space-y-6">
            <Section title="Contact">
              <Field label="Email" error={errors.email?.message}>
                <input type="email" {...register("email")} className={inputCls} />
              </Field>
              <Field label="Phone" error={errors.phone?.message}>
                <input type="tel" {...register("phone")} className={inputCls} />
              </Field>
            </Section>

            <Section title="Shipping address">
              <Field label="Full name" error={errors.fullName?.message}>
                <input {...register("fullName")} className={inputCls} />
              </Field>
              <Field label="Address line 1" error={errors.line1?.message}>
                <input {...register("line1")} className={inputCls} />
              </Field>
              <Field label="Address line 2 (optional)">
                <input {...register("line2")} className={inputCls} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="City" error={errors.city?.message}><input {...register("city")} className={inputCls} /></Field>
                <Field label="State" error={errors.state?.message}><input {...register("state")} className={inputCls} /></Field>
                <Field label="Pincode" error={errors.pincode?.message}><input {...register("pincode")} className={inputCls} /></Field>
              </div>
            </Section>

            <Section title="Payment method">
              <div className="grid gap-3 sm:grid-cols-3">
                {[{ v: "cod", i: Truck, l: "Cash on delivery" }, { v: "card", i: CreditCard, l: "Credit / debit card" }, { v: "upi", i: Wallet, l: "UPI" }].map((opt) => (
                  <label key={opt.v} className={"flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition " + (paymentMethod === opt.v ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40")}>
                    <input type="radio" value={opt.v} {...register("paymentMethod")} className="accent-primary" />
                    <opt.i className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">{opt.l}</span>
                  </label>
                ))}
              </div>
              {paymentMethod === "card" ? (
                <div className="mt-4 rounded-2xl bg-beige p-4 text-xs text-earth">
                  Card fields are hidden in this demo — no real payment is processed. Choose any method and click Place order.
                </div>
              ) : null}
            </Section>
          </div>

          <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-soft lg:sticky lg:top-24">
            <h3 className="font-display text-lg font-semibold">Order summary</h3>
            <ul className="mt-4 space-y-3">
              {cart.items.map((it) => {
                const p = getProduct(it.productId);
                if (!p) return null;
                const pack = p.packSizes.find((ps) => ps.grams === it.grams) ?? p.packSizes[0];
                return (
                  <li key={`${it.productId}-${it.grams}`} className="flex gap-3">
                    <img src={p.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
                    <div className="flex-1 text-sm">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{it.grams}g × {it.qty}</p>
                    </div>
                    <div className="font-num text-sm font-semibold">{inr(pack.price * it.qty)}</div>
                  </li>
                );
              })}
            </ul>
            <div className="my-4 h-px bg-border" />
            <div className="space-y-1.5 text-sm">
              <SummaryRow label="Subtotal" value={inr(cart.subtotal)} />
              {cart.discount ? <SummaryRow label="Discount" value={`− ${inr(cart.discount)}`} /> : null}
              <SummaryRow label="Shipping" value={cart.shipping === 0 ? "Free" : inr(cart.shipping)} />
              <div className="my-2 h-px bg-border" />
              <div className="flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="font-num text-lg font-bold text-primary">{inr(cart.total)}</span>
              </div>
            </div>
            <button
              type="submit" disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-earth disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" /> Place order
            </button>
          </aside>
        </form>
      </section>
    </PageShell>
  );
}

const inputCls = "w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none transition focus:border-primary";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <div className="mt-4 space-y-4">{children}</div>
    </div>
  );
}
function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-earth">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-destructive">{error}</span> : null}
    </label>
  );
}
function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-num font-semibold">{value}</span>
    </div>
  );
}