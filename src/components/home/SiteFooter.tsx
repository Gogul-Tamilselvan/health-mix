import { Instagram, Facebook, Youtube, Leaf } from "lucide-react";
import { Link } from "@tanstack/react-router";

type Col = { title: string; links: { label: string; to: string; params?: Record<string, string> }[] };
const cols: Col[] = [
  {
    title: "Shop",
    links: [
      { label: "Kids Growth", to: "/shop/$category", params: { category: "kids-growth" } },
      { label: "Women's Health", to: "/shop/$category", params: { category: "womens-health" } },
      { label: "Diabetic Care", to: "/shop/$category", params: { category: "diabetes-care" } },
      { label: "Immunity", to: "/shop/$category", params: { category: "immunity" } },
      { label: "Senior Nutrition", to: "/shop/$category", params: { category: "senior-nutrition" } },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "All products", to: "/shop" },
      { label: "Ingredient stories", to: "/ingredients" },
      { label: "Health calculator", to: "/quiz" },
      { label: "Wishlist", to: "/wishlist" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", to: "/auth/login" },
      { label: "Create account", to: "/auth/signup" },
      { label: "My account", to: "/account" },
      { label: "Cart", to: "/cart" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Shipping", to: "/shop" },
      { label: "Returns", to: "/shop" },
      { label: "FAQs", to: "/shop" },
      { label: "Contact", to: "/shop" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border" style={{ backgroundColor: "var(--beige)" }}>
      <div className="mx-auto max-w-[1440px] px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Leaf className="h-4 w-4" />
              </span>
              <span className="font-display text-xl font-semibold">Poushtiq</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Traditional Indian health mixes crafted from stone-ground millets, nuts and Ayurvedic
              wisdom. Rooted in Coimbatore since 1998.
            </p>
            <div className="mt-6 flex gap-2">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-earth transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-display text-sm font-semibold text-foreground">{c.title}</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      params={l.params as never}
                      className="transition-colors hover:text-primary"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-border pt-8">
          {["FSSAI Certified", "Organic India", "ISO 22000", "AGMARK", "Vegan Friendly"].map((c) => (
            <span
              key={c}
              className="rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              {c}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Poushtiq Foods · Coimbatore, India</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Shipping policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}