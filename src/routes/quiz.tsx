import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { PageShell } from "@/components/shop/PageShell";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { ProductCard } from "@/components/shop/ProductCard";
import { products } from "@/lib/store/catalog";
import type { GoalKey, Product } from "@/lib/store/types";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Health Mix Finder Quiz — Poushtiq" },
      { name: "description", content: "Answer 5 quick questions and find your ideal Poushtiq health mix in seconds." },
      { property: "og:title", content: "Health Mix Finder — Poushtiq" },
      { property: "og:description", content: "Personal recommendations based on your goal, age and lifestyle." },
    ],
  }),
  component: QuizPage,
});

type Answers = {
  goal: GoalKey | null;
  age: "kid" | "teen" | "adult" | "senior" | null;
  gender: "female" | "male" | "any" | null;
  diet: "veg" | "vegan" | "no-sugar" | null;
  activity: "low" | "moderate" | "high" | null;
};

const steps = [
  {
    key: "goal", title: "What's your primary goal?",
    options: [
      { v: "kids-growth", l: "Kids growth", e: "🌱" },
      { v: "weight-gain", l: "Weight gain", e: "🥣" },
      { v: "immunity", l: "Daily immunity", e: "🛡️" },
      { v: "diabetes", l: "Sugar management", e: "🩺" },
      { v: "protein", l: "Protein & fitness", e: "💪" },
      { v: "womens-health", l: "Women's health", e: "🌸" },
      { v: "seniors", l: "Senior nutrition", e: "🌾" },
      { v: "pregnancy", l: "Pregnancy support", e: "🤱" },
    ],
  },
  { key: "age", title: "Who is it for?", options: [
    { v: "kid", l: "A child (2–12)", e: "🧒" }, { v: "teen", l: "A teenager", e: "🧑" },
    { v: "adult", l: "An adult", e: "🧑‍🦱" }, { v: "senior", l: "A senior (55+)", e: "🧓" },
  ]},
  { key: "gender", title: "Any specific needs?", options: [
    { v: "female", l: "Women-specific", e: "🌸" }, { v: "male", l: "Men-focused", e: "💪" }, { v: "any", l: "Everyone", e: "🌾" },
  ]},
  { key: "diet", title: "Diet preference", options: [
    { v: "veg", l: "Vegetarian", e: "🥗" }, { v: "vegan", l: "Vegan / dairy-free", e: "🌱" }, { v: "no-sugar", l: "No added sugar", e: "🚫🍬" },
  ]},
  { key: "activity", title: "Activity level", options: [
    { v: "low", l: "Mostly sedentary", e: "🛋️" }, { v: "moderate", l: "Moderately active", e: "🚶" }, { v: "high", l: "Very active / gym", e: "🏋️" },
  ]},
] as const;

function scoreProduct(p: Product, a: Answers): { score: number; reasons: string[] } {
  let score = 0; const reasons: string[] = [];
  if (a.goal && p.goalScore[a.goal]) { score += p.goalScore[a.goal]! * 3; reasons.push(`Targets ${a.goal.replace("-", " ")}`); }
  if (a.age === "kid" && p.category === "kids-growth") { score += 6; reasons.push("Made for children"); }
  if (a.age === "senior" && p.category === "senior-nutrition") { score += 6; reasons.push("Formulated for seniors"); }
  if (a.gender === "female" && (p.category === "womens-health" || p.category === "pregnancy")) { score += 3; reasons.push("Women's wellness focus"); }
  if (a.activity === "high" && (p.category === "protein" || p.category === "weight-gain")) { score += 4; reasons.push("High-protein for active bodies"); }
  if (a.diet === "no-sugar" && p.category === "diabetes-care") { score += 4; reasons.push("Zero added sugar"); }
  score += p.rating; // small tiebreaker
  return { score, reasons };
}

function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ goal: null, age: null, gender: null, diet: null, activity: null });
  const [done, setDone] = useState(false);

  const current = steps[step];
  const isLast = step === steps.length - 1;

  const setAnswer = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };
  const answerValue = (answers as Record<string, string | null>)[current.key];

  const results = done
    ? [...products]
        .map((p) => ({ p, ...scoreProduct(p, answers) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
    : [];

  return (
    <PageShell>
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Health Quiz" }]} />

        {!done ? (
          <div className="mt-8 rounded-3xl border border-border bg-card p-8 shadow-soft md:p-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="h-3 w-3" /> Health mix finder
              </span>
              <span className="font-num text-xs text-muted-foreground">Step {step + 1} of {steps.length}</span>
            </div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
            </div>

            <h1 className="mt-8 font-display text-3xl font-semibold md:text-4xl">{current.title}</h1>

            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
              {current.options.map((opt) => (
                <button
                  key={opt.v}
                  onClick={() => setAnswer(current.key, opt.v)}
                  className={"flex flex-col items-start rounded-2xl border p-4 text-left transition " + (answerValue === opt.v ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card hover:border-primary/40")}
                >
                  <span className="text-2xl">{opt.e}</span>
                  <span className="mt-2 text-sm font-medium">{opt.l}</span>
                </button>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </button>
              <button
                onClick={() => (isLast ? setDone(true) : setStep((s) => s + 1))}
                disabled={!answerValue}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-earth disabled:opacity-40"
              >
                {isLast ? "See my results" : "Continue"} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="h-3 w-3" /> Your top 3 blends
              </span>
              <h1 className="mt-4 font-display text-3xl font-semibold md:text-4xl">Perfect matches for you</h1>
              <p className="mt-2 text-muted-foreground">Based on your goal, lifestyle and preferences.</p>
            </div>

            <div className="mt-8 space-y-8">
              {results.map(({ p, reasons }, i) => (
                <div key={p.slug} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary font-num text-sm font-bold text-primary-foreground">{i + 1}</span>
                    <span className="text-xs uppercase tracking-wider text-earth">Best match{i === 0 ? "" : ` #${i + 1}`}</span>
                  </div>
                  <div className="grid gap-6 md:grid-cols-[220px_1fr]">
                    <ProductCard product={p} />
                    <div>
                      <h3 className="font-display text-lg font-semibold">Why this fits you</h3>
                      <ul className="mt-2 space-y-1.5 text-sm text-foreground/85">
                        {reasons.map((r) => (
                          <li key={r} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {r}
                          </li>
                        ))}
                        {reasons.length === 0 ? <li>Highly rated everyday wellness blend</li> : null}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => { setDone(false); setStep(0); setAnswers({ goal: null, age: null, gender: null, diet: null, activity: null }); }}
                className="rounded-full border border-earth/25 bg-card px-6 py-3 text-sm font-semibold text-earth hover:bg-secondary"
              >
                Retake quiz
              </button>
              <Link to="/shop" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-earth">
                Browse all products
              </Link>
            </div>
          </div>
        )}
      </section>
    </PageShell>
  );
}