import { Link } from "@tanstack/react-router";
import { categories } from "@/lib/store/catalog";

export function ShopByGoal() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-20">
      <SectionHeader
        eyebrow="Shop By Goal"
        title="Choose what your body needs today"
        sub="Every blend is formulated around a specific wellness intent — pick yours."
      />
      <div className="mt-12 grid grid-cols-4 gap-x-4 gap-y-10 md:grid-cols-8">
        {categories.map((g) => (
          <Link
            key={g.slug}
            to="/shop/$category"
            params={{ category: g.slug }}
            className="group flex flex-col items-center text-center"
          >
            <div
              className="flex h-24 w-24 items-center justify-center rounded-full border border-border bg-card text-3xl shadow-soft transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lift"
              style={{ backgroundColor: "var(--beige)" }}
            >
              <span>{g.emoji}</span>
            </div>
            <span className="mt-3 text-[13px] font-medium text-foreground/85 leading-tight">{g.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  sub,
  center = true,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        <span className="h-px w-8 bg-primary/40" />
        {eyebrow}
        <span className="h-px w-8 bg-primary/40" />
      </div>
      <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {sub ? <p className="mt-4 text-muted-foreground">{sub}</p> : null}
    </div>
  );
}