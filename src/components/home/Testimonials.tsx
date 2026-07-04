import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/home-data";
import { SectionHeader } from "./ShopByGoal";

export function Testimonials() {
  return (
    <section className="py-24" style={{ backgroundColor: "var(--beige)" }}>
      <div className="mx-auto max-w-[1440px] px-6">
        <SectionHeader
          eyebrow="Real families, real reviews"
          title="Trusted at breakfast tables across India"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl border border-border bg-card p-8"
            >
              <Quote className="h-6 w-6 text-primary/60" />
              <div className="mt-4 flex gap-1" style={{ color: "var(--turmeric)" }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-base leading-relaxed text-foreground/85">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-5">
                <div className="font-display font-semibold text-foreground">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.place}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}