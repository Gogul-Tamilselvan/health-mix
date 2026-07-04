import { blogPosts } from "@/lib/home-data";
import { SectionHeader } from "./ShopByGoal";

export function BlogTeaser() {
  return (
    <section className="py-24" style={{ backgroundColor: "var(--beige)" }}>
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div className="max-w-xl">
            <SectionHeader eyebrow="Journal" title="Wellness stories & guides" center={false} />
          </div>
          <a href="#" className="text-sm font-medium text-primary hover:underline">
            All articles →
          </a>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span
                className="w-fit rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary"
                style={{ backgroundColor: "color-mix(in oklab, var(--leaf) 12%, transparent)" }}
              >
                {p.cat}
              </span>
              <h3 className="mt-5 flex-1 font-display text-xl font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
                <span>{p.read}</span>
                <span className="text-primary">Read →</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}