import { Link } from "@tanstack/react-router";
import { ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/store/CartContext";
import { getProduct, inr } from "@/lib/store/catalog";
import { QtyStepper } from "./QtyStepper";

export function MiniCartSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const cart = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-earth/40 backdrop-blur-sm" onClick={onClose} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-card shadow-lift">
        <header className="flex items-center justify-between border-b border-border p-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-primary" />
            <span className="font-display text-lg font-semibold">Your cart</span>
            <span className="font-num text-sm text-muted-foreground">({cart.itemCount})</span>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-1.5 hover:bg-secondary">
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          {cart.items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
              <p className="mt-4 text-sm text-muted-foreground">Your cart is empty.</p>
              <Link
                to="/shop"
                onClick={onClose}
                className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-earth"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {cart.items.map((it) => {
                const p = getProduct(it.productId);
                if (!p) return null;
                const pack = p.packSizes.find((ps) => ps.grams === it.grams) ?? p.packSizes[0];
                return (
                  <li key={`${it.productId}-${it.grams}`} className="flex gap-3 p-4">
                    <img src={p.image} alt={p.name} className="h-20 w-20 rounded-xl object-cover" />
                    <div className="flex flex-1 flex-col">
                      <Link
                        to="/product/$slug"
                        params={{ slug: p.slug }}
                        onClick={onClose}
                        className="font-display text-sm font-semibold text-foreground hover:text-primary"
                      >
                        {p.name}
                      </Link>
                      <span className="text-[11px] text-muted-foreground">{it.grams}g pack</span>
                      <div className="mt-2 flex items-center justify-between">
                        <QtyStepper
                          value={it.qty}
                          onChange={(n) => cart.setQty(p.slug, it.grams, n)}
                        />
                        <div className="text-right">
                          <div className="font-num text-sm font-semibold text-foreground">
                            {inr(pack.price * it.qty)}
                          </div>
                          <button
                            onClick={() => cart.remove(p.slug, it.grams)}
                            className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-3 w-3" /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.items.length > 0 ? (
          <footer className="border-t border-border p-5">
            <div className="mb-3 flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-num font-semibold">{inr(cart.subtotal)}</span>
            </div>
            <div className="flex gap-2">
              <Link
                to="/cart"
                onClick={onClose}
                className="flex-1 rounded-full border border-earth/25 bg-card px-4 py-3 text-center text-sm font-semibold text-earth hover:bg-secondary"
              >
                View cart
              </Link>
              <Link
                to="/checkout"
                onClick={onClose}
                className="flex-1 rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground hover:bg-earth"
              >
                Checkout
              </Link>
            </div>
          </footer>
        ) : null}
      </aside>
    </div>
  );
}