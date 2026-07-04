import { Leaf, Ban, Wheat, ScrollText } from "lucide-react";
import { SectionHeader } from "./ShopByGoal";

const features = [
  {
    icon: Leaf,
    title: "100% Natural",
    desc: "Sun-dried, hand-cleaned ingredients. No colors, no preservatives.",
  },
  {
    icon: Ban,
    title: "No Artificial Sugar",
    desc: "Sweetened only with palm jaggery and Medjool dates.",
  },
  {
    icon: Wheat,
    title: "Stone Ground",
    desc: "Cold-milled on granite to preserve nutrients and aroma.",
  },
  {
    icon: ScrollText,
    title: "Traditional Recipe",
    desc: "Blended to a 4-generation family formula from Coimbatore.",
  },
];

export function WhyChooseUs() {
  return (
    <section
      className="py-24"
      style={{ background: "linear-gradient(180deg, var(--cream), var(--beige))" }}
    >
      <div className="mx-auto max-w-[1440px] px-6">
        <SectionHeader
          eyebrow="The Poushtiq way"
          title="Why our health mix is different"
          sub="No shortcuts. No filler grains. Just the way your grandmother would have made it."
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ backgroundColor: "color-mix(in oklab, var(--leaf) 15%, transparent)" }}
              >
                <Icon className="h-6 w-6" style={{ color: "var(--primary)" }} strokeWidth={1.6} />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}