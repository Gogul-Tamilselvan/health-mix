import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LogOut, MapPin, Package, User, Heart, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/shop/PageShell";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { useAuth } from "@/lib/store/AuthContext";
import { useWishlist } from "@/lib/store/WishlistContext";
import { getProduct, inr } from "@/lib/store/catalog";
import { ProductCard } from "@/components/shop/ProductCard";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "My Account — Poushtiq" },
      { name: "description", content: "Your Poushtiq account: orders, addresses, wishlist and profile." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AccountPage,
});

type Tab = "profile" | "orders" | "addresses" | "wishlist";

function AccountPage() {
  const auth = useAuth();
  const wl = useWishlist();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("orders");

  useEffect(() => {
    if (auth.user === null) {
      // hydration happens on mount — give it a tick before redirecting
      const t = setTimeout(() => {
        if (typeof window !== "undefined" && !localStorage.getItem("poushtiq.auth.current")) {
          navigate({ to: "/auth/login", search: { redirect: "/account" } });
        }
      }, 100);
      return () => clearTimeout(t);
    }
  }, [auth.user, navigate]);

  if (!auth.user) {
    return (
      <PageShell>
        <div className="mx-auto max-w-lg px-6 py-24 text-center">
          <h1 className="font-display text-3xl font-semibold">Sign in required</h1>
          <p className="mt-2 text-muted-foreground">You need to be signed in to view your account.</p>
          <Link to="/auth/login" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Sign in</Link>
        </div>
      </PageShell>
    );
  }

  const tabs: { k: Tab; l: string; i: React.ElementType }[] = [
    { k: "orders", l: "Orders", i: Package },
    { k: "wishlist", l: "Wishlist", i: Heart },
    { k: "addresses", l: "Addresses", i: MapPin },
    { k: "profile", l: "Profile", i: User },
  ];

  const wishlistItems = wl.ids.map(getProduct).filter(Boolean);

  return (
    <PageShell>
      <section className="mx-auto max-w-[1440px] px-6 py-10">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Account" }]} />
        <h1 className="mt-4 font-display text-4xl font-semibold">Hi, {auth.user.name.split(" ")[0]}</h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="h-fit rounded-3xl border border-border bg-card p-3">
            <ul className="space-y-1">
              {tabs.map((t) => (
                <li key={t.k}>
                  <button
                    onClick={() => setTab(t.k)}
                    className={"flex w-full items-center gap-2.5 rounded-2xl px-4 py-2.5 text-sm transition " + (tab === t.k ? "bg-primary/10 text-primary font-semibold" : "text-foreground/80 hover:bg-secondary")}
                  >
                    <t.i className="h-4 w-4" /> {t.l}
                  </button>
                </li>
              ))}
              <li className="mt-2 border-t border-border pt-2">
                <button
                  onClick={() => { auth.logout(); navigate({ to: "/" }); toast.success("Signed out"); }}
                  className="flex w-full items-center gap-2.5 rounded-2xl px-4 py-2.5 text-sm text-earth hover:bg-secondary"
                >
                  <LogOut className="h-4 w-4" /> Sign out
                </button>
              </li>
            </ul>
          </aside>

          <div>
            {tab === "orders" && (
              <div className="space-y-4">
                {auth.user.orders.length === 0 ? (
                  <div className="rounded-3xl border border-border bg-card p-10 text-center">
                    <Package className="mx-auto h-8 w-8 text-muted-foreground" />
                    <p className="mt-3 text-sm text-muted-foreground">No orders yet. Your recent purchases will show here.</p>
                    <Link to="/shop" className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Start shopping</Link>
                  </div>
                ) : (
                  auth.user.orders.map((o) => (
                    <div key={o.id} className="rounded-3xl border border-border bg-card p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-num font-semibold text-foreground">{o.id}</p>
                          <p className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                        </div>
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{o.status}</span>
                      </div>
                      <ul className="mt-4 divide-y divide-border">
                        {o.items.map((it) => (
                          <li key={`${it.productId}-${it.grams}`} className="flex items-center gap-3 py-3">
                            <img src={it.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                            <div className="flex-1 text-sm"><p className="font-medium">{it.name}</p><p className="text-xs text-muted-foreground">{it.grams}g × {it.qty}</p></div>
                            <div className="font-num text-sm font-semibold">{inr(it.price * it.qty)}</div>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-2 flex justify-between border-t border-border pt-3 text-sm">
                        <span>Total</span>
                        <span className="font-num text-lg font-bold">{inr(o.total)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === "wishlist" && (
              wishlistItems.length === 0 ? (
                <div className="rounded-3xl border border-border bg-card p-10 text-center">
                  <Heart className="mx-auto h-8 w-8 text-muted-foreground" />
                  <p className="mt-3 text-sm text-muted-foreground">Your wishlist is empty.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {wishlistItems.map((p) => p ? <ProductCard key={p.slug} product={p} /> : null)}
                </div>
              )
            )}

            {tab === "addresses" && <AddressBook />}
            {tab === "profile" && <ProfileEditor />}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function AddressBook() {
  const auth = useAuth();
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ fullName: "", phone: "", line1: "", city: "", state: "", pincode: "" });

  if (!auth.user) return null;

  return (
    <div className="space-y-4">
      {auth.user.addresses.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          You haven't saved any addresses yet.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {auth.user.addresses.map((a) => (
            <div key={a.id} className="rounded-3xl border border-border bg-card p-5">
              <p className="font-display font-semibold">{a.fullName}</p>
              <p className="mt-1 text-sm text-muted-foreground">{a.line1}{a.line2 ? `, ${a.line2}` : ""}</p>
              <p className="text-sm text-muted-foreground">{a.city}, {a.state} · {a.pincode}</p>
              <p className="mt-1 text-xs text-muted-foreground">{a.phone}</p>
              <button onClick={() => auth.removeAddress(a.id)} className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive">
                <Trash2 className="h-3 w-3" /> Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {adding ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!form.fullName || !form.line1 || !form.city || !form.pincode) return;
            auth.addAddress(form);
            setForm({ fullName: "", phone: "", line1: "", city: "", state: "", pincode: "" });
            setAdding(false);
            toast.success("Address saved");
          }}
          className="rounded-3xl border border-border bg-card p-5"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { k: "fullName", l: "Full name" }, { k: "phone", l: "Phone" },
              { k: "line1", l: "Address", full: true }, { k: "city", l: "City" }, { k: "state", l: "State" }, { k: "pincode", l: "Pincode" },
            ].map((f) => (
              <label key={f.k} className={f.full ? "sm:col-span-2 block" : "block"}>
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-earth">{f.l}</span>
                <input
                  value={(form as Record<string, string>)[f.k]}
                  onChange={(e) => setForm((prev) => ({ ...prev, [f.k]: e.target.value }))}
                  className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </label>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button type="submit" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-earth">Save address</button>
            <button type="button" onClick={() => setAdding(false)} className="rounded-full border border-border px-5 py-2.5 text-sm">Cancel</button>
          </div>
        </form>
      ) : (
        <button onClick={() => setAdding(true)} className="inline-flex items-center gap-2 rounded-full border border-earth/25 bg-card px-5 py-2.5 text-sm font-semibold text-earth hover:bg-secondary">
          <Plus className="h-3.5 w-3.5" /> Add address
        </button>
      )}
    </div>
  );
}

function ProfileEditor() {
  const auth = useAuth();
  const [name, setName] = useState(auth.user?.name ?? "");
  if (!auth.user) return null;
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); auth.updateProfile({ name }); toast.success("Profile updated"); }}
      className="rounded-3xl border border-border bg-card p-6"
    >
      <h3 className="font-display text-lg font-semibold">Profile</h3>
      <div className="mt-4 max-w-md space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-earth">Full name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-earth">Email</span>
          <input value={auth.user.email} disabled className="w-full rounded-2xl border border-border bg-secondary px-4 py-3 text-sm text-muted-foreground" />
        </label>
        <button type="submit" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-earth">Save changes</button>
      </div>
    </form>
  );
}