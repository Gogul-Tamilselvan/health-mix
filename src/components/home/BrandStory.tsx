import { images } from "@/lib/home-data";
import { ArrowRight } from "lucide-react";

export function BrandStory() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-24">
      <div className="grid grid-cols-1 items-center gap-14 overflow-hidden rounded-[32px] border border-border bg-card lg:grid-cols-2">
        <div className="relative aspect-[4/5] lg:aspect-auto lg:h-full">
          <img
            src={images.brandStory}
            alt="Poushtiq farmer partner harvesting millets"
            loading="lazy"
            width={1280}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="px-8 pb-12 pt-4 lg:px-14 lg:py-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Since 1998</div>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Rooted in tradition.
            <br />
            Grown with tradition.
          </h2>
          <p className="mt-5 max-w-lg text-muted-foreground">
            Poushtiq began in a small village kitchen in Coimbatore, where three generations of
            women stone-ground millets for the family every dawn. Today we partner with 42 organic
            farmers across Tamil Nadu and Karnataka — but the recipe hasn't changed.
          </p>
          <div className="mt-8 grid max-w-md grid-cols-3 gap-6">
            <StoryStat n="42" l="Farmer partners" />
            <StoryStat n="27" l="Years brewing" />
            <StoryStat n="0" l="Preservatives" />
          </div>
          <a
            href="#"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-earth px-6 py-3 text-sm font-semibold text-cream transition-all hover:-translate-y-0.5"
            style={{ backgroundColor: "var(--earth)", color: "var(--cream)" }}
          >
            Read our full story <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function StoryStat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-num text-3xl font-bold text-primary">{n}</div>
      <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
    </div>
  );
}