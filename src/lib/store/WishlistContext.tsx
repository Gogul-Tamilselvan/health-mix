import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Ctx = {
  ids: string[];
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const WishlistCtx = createContext<Ctx | null>(null);
const LS = "poushtiq.wishlist";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS);
      if (raw) setIds(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem(LS, JSON.stringify(ids)); } catch { /* ignore */ }
  }, [ids]);

  const value: Ctx = {
    ids,
    has: (slug) => ids.includes(slug),
    toggle: (slug) =>
      setIds((prev) => (prev.includes(slug) ? prev.filter((x) => x !== slug) : [...prev, slug])),
    remove: (slug) => setIds((prev) => prev.filter((x) => x !== slug)),
    clear: () => setIds([]),
  };
  return <WishlistCtx.Provider value={value}>{children}</WishlistCtx.Provider>;
}

export function useWishlist() {
  const c = useContext(WishlistCtx);
  if (!c) throw new Error("useWishlist must be used within WishlistProvider");
  return c;
}