import { AnnouncementBar } from "./AnnouncementBar";
import { SiteHeader } from "./SiteHeader";
import { Hero } from "./Hero";
import { ShopByGoal } from "./ShopByGoal";
import { BestSellers } from "./BestSellers";
import { WhyChooseUs } from "./WhyChooseUs";
import { IngredientShowcase } from "./IngredientShowcase";
import { NutritionCompare } from "./NutritionCompare";
import { HowToPrepare } from "./HowToPrepare";
import { Testimonials } from "./Testimonials";
import { RecipeGrid } from "./RecipeGrid";
import { BrandStory } from "./BrandStory";
import { BlogTeaser } from "./BlogTeaser";
import { InstagramGrid } from "./InstagramGrid";
import { Newsletter } from "./Newsletter";
import { SiteFooter } from "./SiteFooter";

export function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <ShopByGoal />
        <BestSellers />
        <WhyChooseUs />
        <IngredientShowcase />
        <NutritionCompare />
        <HowToPrepare />
        <Testimonials />
        <RecipeGrid />
        <BrandStory />
        <BlogTeaser />
        <InstagramGrid />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  );
}