import { Instagram } from "lucide-react";
import { ingredients, recipes } from "@/lib/home-data";

export function InstagramGrid() {
  const pics = [
    recipes[0].image,
    ingredients[2].image,
    recipes[3].image,
    ingredients[3].image,
    recipes[5].image,
    ingredients[4].image,
  ];
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-24">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <Instagram className="h-4 w-4" />
          @poushtiqfoods
        </div>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Follow the everyday wellness
        </h2>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-6">
        {pics.map((src, i) => (
          <a key={i} href="#" className="group relative aspect-square overflow-hidden rounded-2xl">
            <img
              src={src}
              alt="Poushtiq instagram post"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-primary/0 transition-colors duration-300 group-hover:bg-primary/40">
              <Instagram className="h-6 w-6 text-cream opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}