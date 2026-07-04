import { Search, Heart, User as UserIcon, ShoppingBag, Leaf, LogOut, Package, LayoutDashboard } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useCart } from "@/lib/store/CartContext";
import { useWishlist } from "@/lib/store/WishlistContext";
import { useAuth } from "@/lib/store/AuthContext";
import { MiniCartSheet } from "@/components/shop/MiniCartSheet";

const nav: { label: string; to: string; params?: Record<string, string> }[] = [
  { label: "Shop", to: "/shop" },
  { label: "Kids", to: "/shop/$category", params: { category: "kids-growth" } },
  { label: "Women's Health", to: "/shop/$category", params: { category: "womens-health" } },
  { label: "Diabetic", to: "/shop/$category", params: { category: "diabetes-care" } },
  { label: "Ingredients", to: "/ingredients" },
  { label: "Quiz", to: "/quiz" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const cart = useCart();
  const wl = useWishlist();
  const auth = useAuth();
  const navigate = useNavigate();
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!accountOpen) return;
    const onDown = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) setAccountOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [accountOpen]);

  return (
    <>
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-background/75 border-b border-border" : "bg-background"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center gap-6 px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Leaf className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">Poushtiq</span>
        </Link>
        <nav className="ml-6 hidden lg:flex items-center gap-7 text-sm text-foreground/80">
          {nav.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              params={n.params as never}
              className="transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <Link
            to="/shop"
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/40"
          >
            <Search className="h-4 w-4" />
            <span>Search wellness...</span>
          </Link>
          <Link to="/wishlist" aria-label="Wishlist">
            <IconBtn badge={wl.ids.length || undefined}>
              <Heart className="h-4.5 w-4.5" />
            </IconBtn>
          </Link>

          <div ref={accountRef} className="relative">
            <button onClick={() => setAccountOpen((v) => !v)} aria-label="Account">
              <IconBtn><UserIcon className="h-4.5 w-4.5" /></IconBtn>
            </button>
            {accountOpen ? (
              <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
                {auth.user ? (
                  <div>
                    <div className="border-b border-border px-4 py-3">
                      <p className="text-xs text-muted-foreground">Signed in as</p>
                      <p className="truncate font-display text-sm font-semibold">{auth.user.name}</p>
                    </div>
                    <MenuLink to="/account" onSelect={() => setAccountOpen(false)}><LayoutDashboard className="h-4 w-4" /> My account</MenuLink>
                    <MenuLink to="/account" onSelect={() => setAccountOpen(false)}><Package className="h-4 w-4" /> Orders</MenuLink>
                    <MenuLink to="/wishlist" onSelect={() => setAccountOpen(false)}><Heart className="h-4 w-4" /> Wishlist</MenuLink>
                    <button
                      onClick={() => { auth.logout(); setAccountOpen(false); navigate({ to: "/" }); }}
                      className="flex w-full items-center gap-2 border-t border-border px-4 py-2.5 text-left text-sm text-earth hover:bg-secondary"
                    >
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </div>
                ) : (
                  <div className="p-3">
                    <Link
                      to="/auth/login"
                      onClick={() => setAccountOpen(false)}
                      className="mb-2 block w-full rounded-full bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground hover:bg-earth"
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/auth/signup"
                      onClick={() => setAccountOpen(false)}
                      className="block w-full rounded-full border border-earth/25 bg-card px-4 py-2 text-center text-sm font-semibold text-earth hover:bg-secondary"
                    >
                      Create account
                    </Link>
                  </div>
                )}
              </div>
            ) : null}
          </div>

          <button onClick={() => setCartOpen(true)} aria-label="Open cart">
            <IconBtn badge={cart.itemCount || undefined}>
              <ShoppingBag className="h-4.5 w-4.5" />
            </IconBtn>
          </button>
        </div>
      </div>
    </header>
    <MiniCartSheet open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

function IconBtn({ children, badge }: { children: React.ReactNode; badge?: number }) {
  return (
    <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition hover:bg-secondary hover:text-primary">
      {children}
      {badge ? (
        <span
          style={{ backgroundColor: "var(--turmeric)" }}
          className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-num text-[10px] font-semibold text-earth"
        >
          {badge}
        </span>
      ) : null}
    </span>
  );
}

function MenuLink({ to, children, onSelect }: { to: string; children: React.ReactNode; onSelect: () => void }) {
  return (
    <Link
      to={to}
      onClick={onSelect}
      className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground/85 hover:bg-secondary"
    >
      {children}
    </Link>
  );
}