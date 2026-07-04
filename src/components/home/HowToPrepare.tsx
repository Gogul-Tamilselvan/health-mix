import { SectionHeader } from "./ShopByGoal";

const steps = [
  { n: "01", title: "Add", desc: "Two heaped tablespoons of Poushtiq mix." },
  { n: "02", title: "Mix", desc: "Warm milk, water, or your favourite plant milk." },
  { n: "03", title: "Enjoy", desc: "Sip warm, or blend cold with dates and ice." },
];

export function HowToPrepare() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-24">
      <SectionHeader
        eyebrow="How to prepare"
        title="Ready in under 60 seconds"
        sub="A wholesome bowl the way your amma would approve of."
      />
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.n} className="relative rounded-3xl border border-border bg-card p-8 shadow-soft">
            <div
              className="font-num text-6xl font-bold leading-none"
              style={{ color: "color-mix(in oklab, var(--primary) 20%, transparent)" }}
            >
              {s.n}
            </div>
            <h3 className="mt-4 font-display text-2xl font-semibold text-foreground">{s.title}</h3>
            <p className="mt-2 text-muted-foreground">{s.desc}</p>
            {i < steps.length - 1 && (
              <div
                className="pointer-events-none absolute right-[-14px] top-1/2 hidden h-px w-7 md:block"
                style={{ backgroundColor: "var(--border)" }}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}