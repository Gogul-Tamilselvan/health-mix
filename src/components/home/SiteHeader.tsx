import { Search, Heart, User, ShoppingBag, Leaf } from "lucide-react";
import { useEffect, useState } from "react";

const nav = ["Shop", "Health Mix", "Kids", "Women's Health", "Diabetic", "Recipes", "Blog", "About"];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-background/75 border-b border-border" : "bg-background"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center gap-6 px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Leaf className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">Poushtiq</span>
        </a>
        <nav className="ml-6 hidden lg:flex items-center gap-7 text-sm text-foreground/80">
          {nav.map((n) => (
            <a key={n} href="#" className="transition-colors hover:text-primary">
              {n}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <button className="hidden md:inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/40">
            <Search className="h-4 w-4" />
            <span>Search wellness...</span>
          </button>
          <IconBtn><Heart className="h-4.5 w-4.5" /></IconBtn>
          <IconBtn><User className="h-4.5 w-4.5" /></IconBtn>
          <IconBtn badge={2}><ShoppingBag className="h-4.5 w-4.5" /></IconBtn>
        </div>
      </div>
    </header>
  );
}

function IconBtn({ children, badge }: { children: React.ReactNode; badge?: number }) {
  return (
    <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition hover:bg-secondary hover:text-primary">
      {children}
      {badge ? (
        <span
          style={{ backgroundColor: "var(--turmeric)" }}
          className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-num text-[10px] font-semibold text-earth"
        >
          {badge}
        </span>
      ) : null}
    </button>
  );
}