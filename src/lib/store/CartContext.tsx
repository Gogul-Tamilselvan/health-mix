import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem } from "./types";
import { COUPONS, FLAT_SHIPPING, FREE_SHIPPING_THRESHOLD, getProduct } from "./catalog";

type CartCtx = {
  items: CartItem[];
  itemCount: number;
  add: (productId: string, qty?: number, grams?: number) => void;
  remove: (productId: string, grams: number) => void;
  setQty: (productId: string, grams: number, qty: number) => void;
  clear: () => void;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  coupon: string | null;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const LS_ITEMS = "poushtiq.cart.items";
const LS_COUPON = "poushtiq.cart.coupon";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_ITEMS);
      if (raw) setItems(JSON.parse(raw));
      const c = localStorage.getItem(LS_COUPON);
      if (c) setCoupon(c);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try { localStorage.setItem(LS_ITEMS, JSON.stringify(items)); } catch { /* ignore */ }
  }, [items]);
  useEffect(() => {
    try {
      if (coupon) localStorage.setItem(LS_COUPON, coupon);
      else localStorage.removeItem(LS_COUPON);
    } catch { /* ignore */ }
  }, [coupon]);

  const add = useCallback((productId: string, qty = 1, grams?: number) => {
    const p = getProduct(productId);
    if (!p) return;
    const g = grams ?? p.packSizes[Math.min(1, p.packSizes.length - 1)]?.grams ?? p.packSizes[0].grams;
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.grams === g);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { productId, qty, grams: g }];
    });
  }, []);

  const remove = useCallback((productId: string, grams: number) => {
    setItems((prev) => prev.filter((i) => !(i.productId === productId && i.grams === grams)));
  }, []);

  const setQty = useCallback((productId: string, grams: number, qty: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.productId === productId && i.grams === grams ? { ...i, qty } : i))
        .filter((i) => i.qty > 0),
    );
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    setCoupon(null);
  }, []);

  const { subtotal, itemCount } = useMemo(() => {
    let s = 0, c = 0;
    for (const it of items) {
      const p = getProduct(it.productId);
      if (!p) continue;
      const pack = p.packSizes.find((ps) => ps.grams === it.grams) ?? p.packSizes[0];
      s += pack.price * it.qty;
      c += it.qty;
    }
    return { subtotal: s, itemCount: c };
  }, [items]);

  const discount = useMemo(() => {
    if (!coupon) return 0;
    const c = COUPONS[coupon];
    if (!c) return 0;
    return c.off < 1 ? Math.round(subtotal * c.off) : Math.min(c.off, subtotal);
  }, [coupon, subtotal]);

  const shipping = subtotal === 0 ? 0 : subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const total = Math.max(0, subtotal - discount + shipping);

  const applyCoupon = useCallback((code: string) => {
    const key = code.trim().toUpperCase();
    if (!COUPONS[key]) return { ok: false, message: "Invalid coupon code" };
    setCoupon(key);
    return { ok: true, message: COUPONS[key].label };
  }, []);
  const removeCoupon = useCallback(() => setCoupon(null), []);

  const value: CartCtx = {
    items, itemCount, add, remove, setQty, clear,
    subtotal, shipping, discount, total,
    coupon, applyCoupon, removeCoupon,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}