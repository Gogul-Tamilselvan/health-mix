import { Mail } from "lucide-react";

export function Newsletter() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-24">
      <div
        className="relative overflow-hidden rounded-[32px] px-8 py-14 md:px-16 md:py-20"
        style={{
          background:
            "radial-gradient(circle at 15% 20%, color-mix(in oklab, var(--turmeric) 22%, transparent), transparent 55%), linear-gradient(135deg, var(--primary), color-mix(in oklab, var(--earth) 60%, var(--primary)))",
        }}
      >
        <div className="relative z-10 grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-3 py-1.5 text-xs font-medium text-cream backdrop-blur">
              <Mail className="h-3.5 w-3.5" /> Join 15,000 wellness lovers
            </div>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-cream md:text-5xl" style={{ color: "var(--cream)" }}>
              Healthy recipes,
              <br />
              in your inbox weekly.
            </h2>
            <p className="mt-4 max-w-md text-cream/80" style={{ color: "color-mix(in oklab, var(--cream) 80%, transparent)" }}>
              Ayurvedic tips, seasonal ingredient stories and 10% off your first order.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-3 rounded-2xl bg-cream/10 p-3 backdrop-blur-md sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="you@breakfast.com"
              className="flex-1 rounded-xl bg-cream/95 px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-turmeric"
            />
            <button
              className="rounded-xl px-6 py-3.5 text-sm font-semibold text-earth transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: "var(--turmeric)" }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}