import { ArrowRight, Sparkles } from "lucide-react";
import { images, floatingChips } from "@/lib/home-data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero">
      {/* Decorative leaf pattern */}
      <LeafDeco />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        {/* Left */}
        <div className="animate-reveal">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-3 py-1.5 text-xs font-medium text-primary backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Rooted in Ayurveda · Since 1998</span>
          </div>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Healthy Living
            <br />
            Starts With
            <br />
            <span style={{ color: "var(--primary)" }}>Every Spoon.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Traditional Indian health mixes made from stone-ground millets, sun-dried nuts, seeds
            and Ayurvedic ingredients — never anything artificial.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#shop"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:shadow-lift hover:-translate-y-0.5"
            >
              Shop Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#ingredients"
              className="inline-flex items-center gap-2 rounded-full border border-earth/25 bg-card px-7 py-3.5 text-sm font-semibold text-earth transition-all duration-300 hover:bg-earth hover:text-cream"
            >
              Explore Ingredients
            </a>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 gap-6">
            <Stat n="25K+" l="Families" />
            <Stat n="14+" l="Ingredients" />
            <Stat n="4.9" l="Avg. rating" />
          </div>
        </div>

        {/* Right */}
        <div className="relative aspect-square w-full max-w-[560px] justify-self-center">
          <div
            className="absolute inset-0 rounded-full"
            style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--leaf) 20%, transparent), transparent 65%)" }}
          />
          <img
            src={images.heroPouch}
            alt="Poushtiq premium health mix pouch"
            className="relative z-10 h-full w-full rounded-[32px] object-cover shadow-lift"
            width={1280}
            height={1280}
          />
          {floatingChips.map((c, i) => (
            <FloatingChip key={c.label} {...c} delay={i * 0.6} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-num text-2xl font-bold text-foreground">{n}</div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
    </div>
  );
}

function FloatingChip({
  label,
  top,
  left,
  right,
  bottom,
  delay = 0,
}: {
  label: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay?: number;
}) {
  return (
    <div
      className="animate-float absolute z-20 rounded-full border border-border bg-card/95 px-4 py-2 text-xs font-medium text-earth shadow-soft backdrop-blur"
      style={{ top, left, right, bottom, animationDelay: `${delay}s` }}
    >
      <span className="mr-1.5" style={{ color: "var(--leaf)" }}>●</span>
      {label}
    </div>
  );
}

function LeafDeco() {
  return (
    <>
      <svg
        aria-hidden
        className="pointer-events-none absolute -left-10 top-16 h-40 w-40 opacity-30"
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M50 10 C 20 30, 20 70, 50 90 C 80 70, 80 30, 50 10 Z"
          stroke="var(--leaf)"
          strokeWidth="1"
        />
        <line x1="50" y1="10" x2="50" y2="90" stroke="var(--leaf)" strokeWidth="0.5" />
      </svg>
      <svg
        aria-hidden
        className="pointer-events-none absolute -right-8 bottom-20 h-32 w-32 opacity-25 rotate-45"
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M50 10 C 20 30, 20 70, 50 90 C 80 70, 80 30, 50 10 Z"
          stroke="var(--leaf)"
          strokeWidth="1"
        />
      </svg>
    </>
  );
}