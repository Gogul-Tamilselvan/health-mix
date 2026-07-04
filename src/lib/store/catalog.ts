import prodKids from "@/assets/product-kids.jpg";
import prodWomen from "@/assets/product-women.jpg";
import prodDiabetic from "@/assets/product-diabetic.jpg";
import prodImmunity from "@/assets/product-immunity.jpg";
import ingRagi from "@/assets/ing-ragi.jpg";
import ingFoxtail from "@/assets/ing-foxtail.jpg";
import ingAlmond from "@/assets/ing-almond.jpg";
import ingDates from "@/assets/ing-dates.jpg";
import ingCardamom from "@/assets/ing-cardamom.jpg";
import ingGinger from "@/assets/ing-ginger.jpg";
import ingCashew from "@/assets/ing-cashew.jpg";
import ingJaggery from "@/assets/ing-jaggery.jpg";
import ingHorsegram from "@/assets/ing-horsegram.jpg";
import ingGreengram from "@/assets/ing-greengram.jpg";
import type { CategorySlug, Ingredient, Product } from "./types";

export const categories: { slug: CategorySlug; name: string; emoji: string; blurb: string }[] = [
  { slug: "kids-growth", name: "Kids Growth", emoji: "🌱", blurb: "Bone, brain and immunity support for growing children." },
  { slug: "weight-gain", name: "Weight Gain", emoji: "🥣", blurb: "Calorie-dense, whole-food blends for healthy mass." },
  { slug: "immunity", name: "Immunity", emoji: "🛡️", blurb: "Ayurvedic herbs and warm spices for daily resilience." },
  { slug: "pregnancy", name: "Pregnancy", emoji: "🤱", blurb: "Iron, folate and calcium-rich mixes for mothers." },
  { slug: "diabetes-care", name: "Diabetes Care", emoji: "🩺", blurb: "Low-GI, no-added-sugar blends for stable sugars." },
  { slug: "protein", name: "Protein", emoji: "💪", blurb: "Plant-based protein from millets, gram and nuts." },
  { slug: "womens-health", name: "Women's Health", emoji: "🌸", blurb: "Hormonal balance, iron and post-partum recovery." },
  { slug: "senior-nutrition", name: "Senior Nutrition", emoji: "🌾", blurb: "Easy-digest calcium and joint-friendly nutrition." },
];

export const ingredients: Ingredient[] = [
  { slug: "ragi", name: "Ragi", tagline: "Finger Millet · Calcium powerhouse", image: ingRagi,
    benefits: ["10× more calcium than rice", "Rich in iron & fibre", "Slow-release energy"],
    sourcing: "Rain-fed farms in Kolli Hills, Tamil Nadu. Harvested Nov–Jan, sun-dried on farm.",
    usedIn: ["kids-growth-classic", "kids-daily-nourish", "pregnancy-mother-mix", "senior-strength", "weight-gain-mass-mix"],
    story: "The oldest cultivated cereal in India. Traditionally the first solid food for South-Indian babies." },
  { slug: "foxtail-millet", name: "Foxtail Millet", tagline: "High fibre, low GI", image: ingFoxtail,
    benefits: ["Low glycemic index", "Rich in B vitamins", "Digestion friendly"],
    sourcing: "Organic farmer collective in Salem district. Stone-hulled to preserve germ.",
    usedIn: ["diabetic-care-mix", "diabetic-morning-blend", "protein-power-mix", "womens-wellness"],
    story: "A drought-hardy heritage grain that's staged a quiet comeback in Indian kitchens." },
  { slug: "almond", name: "Almond", tagline: "Brain fuel · Vitamin E", image: ingAlmond,
    benefits: ["Supports memory", "Healthy fats", "Vitamin E for skin"],
    sourcing: "Californian Nonpareil almonds, cold-pressed and lightly roasted in small batches.",
    usedIn: ["kids-growth-classic", "kids-daily-nourish", "womens-wellness", "pregnancy-mother-mix", "protein-power-mix"],
    story: "Soaked overnight and stone-ground with the skin on — the way grandmothers did it." },
  { slug: "dates", name: "Dates", tagline: "Natural sweetener · Iron rich", image: ingDates,
    benefits: ["Replaces refined sugar", "Iron & potassium", "Fibre for gut health"],
    sourcing: "Medjool dates from Rajasthan orchards. De-seeded and dried at low heat.",
    usedIn: ["kids-growth-classic", "weight-gain-mass-mix", "weight-gain-badam-mix", "pregnancy-mother-mix", "senior-strength"],
    story: "Our only sweetener. No cane sugar, no jaggery syrup — dates carry the sweetness." },
  { slug: "cardamom", name: "Cardamom", tagline: "Digestive aromatic", image: ingCardamom,
    benefits: ["Aids digestion", "Freshens breath", "Ayurvedic warming spice"],
    sourcing: "Hand-picked green cardamom from Idukki, Kerala. Whole pods, ground in-house.",
    usedIn: ["kids-growth-classic", "immunity-daily-shield", "womens-wellness", "pregnancy-mother-mix"],
    story: "The queen of spices. A pinch turns any porridge into a comforting cup." },
  { slug: "dry-ginger", name: "Dry Ginger", tagline: "Warming · Anti-inflammatory", image: ingGinger,
    benefits: ["Soothes digestion", "Warms the body", "Reduces bloating"],
    sourcing: "Sun-dried Malabar ginger, air-cured for 30 days before grinding.",
    usedIn: ["immunity-daily-shield", "immunity-golden-blend", "senior-strength", "womens-wellness"],
    story: "Called sonth in Ayurveda — the everyday antidote for winter mornings." },
  { slug: "cashew", name: "Cashew", tagline: "Creamy plant protein", image: ingCashew,
    benefits: ["Healthy fats", "Magnesium", "Silken mouthfeel"],
    sourcing: "W-320 grade cashews from Panruti, Tamil Nadu. Lightly toasted, never fried.",
    usedIn: ["kids-daily-nourish", "weight-gain-badam-mix", "protein-power-mix", "senior-strength"],
    story: "A generous handful in every kilo. This is what makes the mix taste luxurious." },
  { slug: "palm-jaggery", name: "Palm Jaggery", tagline: "Mineral-rich sweet", image: ingJaggery,
    benefits: ["Iron & magnesium", "Slower sugar release", "Traditional sweetener"],
    sourcing: "Panai vellam from coastal Tamil Nadu, tapped from Palmyra palms.",
    usedIn: ["weight-gain-mass-mix", "womens-postpartum", "senior-daily-mix"],
    story: "Older than cane sugar in the Indian pantry. Deep, smoky, and gently sweet." },
  { slug: "horse-gram", name: "Horse Gram", tagline: "Ancient superfood", image: ingHorsegram,
    benefits: ["High protein", "Supports metabolism", "Traditional weight-management"],
    sourcing: "Rain-fed dry-land farms in the Deccan plateau.",
    usedIn: ["protein-power-mix", "diabetic-care-mix", "womens-postpartum"],
    story: "Kollu — the humble pulse Ayurveda has praised for centuries." },
  { slug: "green-gram", name: "Green Gram", tagline: "Plant protein · Gentle", image: ingGreengram,
    benefits: ["Complete plant protein", "Easy to digest", "Cooling in nature"],
    sourcing: "Whole moong from Rajasthan and Karnataka, roasted before grinding.",
    usedIn: ["kids-daily-nourish", "protein-power-mix", "senior-daily-mix", "immunity-golden-blend"],
    story: "The most trusted pulse in Indian homes — a base for our lightest blends." },
];

// helper to reuse pouch imagery consistently
const IMG = { kids: prodKids, women: prodWomen, diabetic: prodDiabetic, immunity: prodImmunity };

const nutritionCommon = [
  { label: "Energy", value: "382 kcal" },
  { label: "Protein", value: "14 g" },
  { label: "Carbohydrates", value: "62 g" },
  { label: "Total Fat", value: "9 g" },
  { label: "Fibre", value: "8 g" },
  { label: "Calcium", value: "320 mg" },
  { label: "Iron", value: "6.4 mg" },
];

const commonFaq = [
  { q: "How long does one pack last?", a: "A 500g pack lasts roughly 25 servings — about 3–4 weeks for one adult." },
  { q: "Any preservatives or added sugar?", a: "Never. Every mix is stone-ground whole ingredients and nothing else." },
  { q: "How should I store it?", a: "Keep in a dry, airtight container away from direct sunlight. Best within 6 months of opening." },
];

function baseFaq(extra: { q: string; a: string }[] = []) {
  return [...extra, ...commonFaq];
}

export const products: Product[] = [
  // KIDS GROWTH
  {
    slug: "kids-growth-classic",
    name: "Kids Growth Classic",
    category: "kids-growth",
    tag: "Bestseller",
    rating: 4.9, reviews: 2148,
    image: IMG.kids, gallery: [IMG.kids, IMG.immunity, IMG.women],
    price: 449, mrp: 549,
    packSizes: [
      { grams: 250, price: 249, mrp: 299 },
      { grams: 500, price: 449, mrp: 549 },
      { grams: 1000, price: 799, mrp: 999 },
    ],
    shortDesc: "22 ingredients for bone strength, brain development and daily immunity.",
    longDesc:
      "Poushtiq's flagship Kids Growth Classic is a stone-ground blend of finger millet, whole almonds, dates, cardamom and 18 other traditional ingredients. Made in small batches with zero added sugar — sweetness comes only from Medjool dates. Trusted by 25,000+ Indian families as their child's first breakfast.",
    benefits: ["Bone strength", "Brain development", "Daily immunity", "Natural sweetness"],
    ingredientSlugs: ["ragi", "almond", "dates", "cardamom", "cashew"],
    nutrition: nutritionCommon,
    howToUse: "Add 2 tablespoons to warm milk (150ml). Stir well and let it rest 30 seconds. Best served warm at breakfast.",
    faq: baseFaq([{ q: "What age is it suitable for?", a: "Recommended for children 2 years and older. For infants under 2, please consult your pediatrician." }]),
    goalScore: { "kids-growth": 10, "weight-gain": 6, immunity: 5, protein: 4 },
  },
  {
    slug: "kids-daily-nourish",
    name: "Kids Daily Nourish",
    category: "kids-growth",
    tag: "Chocolate free",
    rating: 4.8, reviews: 942,
    image: IMG.immunity, gallery: [IMG.immunity, IMG.kids],
    price: 429, mrp: 519,
    packSizes: [
      { grams: 250, price: 239, mrp: 289 },
      { grams: 500, price: 429, mrp: 519 },
    ],
    shortDesc: "Mildly sweet daily blend with green gram, cashew and almond.",
    longDesc: "A lighter, everyday version of our Kids Classic — great for fussy eaters who want a gentler taste. Packed with plant protein from green gram and roasted almonds.",
    benefits: ["Gentle taste", "Plant protein", "Easy digestion"],
    ingredientSlugs: ["ragi", "almond", "cashew", "green-gram"],
    nutrition: nutritionCommon,
    howToUse: "Mix 2 tbsp with warm milk or water. Serve at breakfast or as an evening drink.",
    faq: baseFaq(),
    goalScore: { "kids-growth": 9, protein: 5, "weight-gain": 4 },
  },
  // WEIGHT GAIN
  {
    slug: "weight-gain-mass-mix",
    name: "Healthy Mass Gain Mix",
    category: "weight-gain",
    tag: "High calorie",
    rating: 4.7, reviews: 812,
    image: IMG.women, gallery: [IMG.women, IMG.kids],
    price: 549, mrp: 649,
    packSizes: [
      { grams: 500, price: 549, mrp: 649 },
      { grams: 1000, price: 999, mrp: 1199 },
    ],
    shortDesc: "Calorie-dense blend with dates, ragi and palm jaggery for healthy weight.",
    longDesc: "For adults and teens looking to build weight the traditional way — with real food, not powders. Rich in slow-release carbs, healthy fats and 20g protein per 50g serving.",
    benefits: ["Healthy weight gain", "20g protein / serving", "No steroids or fillers"],
    ingredientSlugs: ["ragi", "dates", "palm-jaggery", "almond"],
    nutrition: nutritionCommon,
    howToUse: "Blend 4 tbsp with 200ml full-fat milk and a banana. Take twice daily, morning and evening.",
    faq: baseFaq(),
    goalScore: { "weight-gain": 10, protein: 7 },
  },
  {
    slug: "weight-gain-badam-mix",
    name: "Badam Weight Builder",
    category: "weight-gain",
    rating: 4.6, reviews: 421,
    image: IMG.kids, gallery: [IMG.kids, IMG.women],
    price: 599, mrp: 699,
    packSizes: [
      { grams: 500, price: 599, mrp: 699 },
    ],
    shortDesc: "Almond-forward blend with cashew, dates and dry fruits.",
    longDesc: "A luxurious almond-heavy blend inspired by traditional badam kheer. Ideal for athletes and post-recovery weight support.",
    benefits: ["Rich in almonds", "Healthy fats", "Recovery friendly"],
    ingredientSlugs: ["almond", "cashew", "dates", "cardamom"],
    nutrition: nutritionCommon,
    howToUse: "2 tbsp with warm milk, twice daily. Add a spoon of ghee for extra calories.",
    faq: baseFaq(),
    goalScore: { "weight-gain": 9, protein: 6 },
  },
  // IMMUNITY
  {
    slug: "immunity-daily-shield",
    name: "Immunity Daily Shield",
    category: "immunity",
    tag: "Ayurvedic",
    rating: 4.8, reviews: 1533,
    image: IMG.immunity, gallery: [IMG.immunity, IMG.diabetic],
    price: 479, mrp: 579,
    packSizes: [
      { grams: 250, price: 269, mrp: 319 },
      { grams: 500, price: 479, mrp: 579 },
    ],
    shortDesc: "Turmeric, ginger and Ayurvedic herbs for daily strength.",
    longDesc: "A warming Ayurvedic blend combining dry ginger, cardamom, tulsi and turmeric with grounding millets. A cup a day through changing seasons.",
    benefits: ["Ayurvedic herbs", "Warming spices", "Daily resilience"],
    ingredientSlugs: ["dry-ginger", "cardamom", "ragi"],
    nutrition: nutritionCommon,
    howToUse: "1 tbsp with warm water or milk each morning. Add a pinch of black pepper for absorption.",
    faq: baseFaq(),
    goalScore: { immunity: 10, seniors: 6 },
  },
  {
    slug: "immunity-golden-blend",
    name: "Golden Turmeric Blend",
    category: "immunity",
    rating: 4.7, reviews: 611,
    image: IMG.diabetic, gallery: [IMG.diabetic],
    price: 499, mrp: 599,
    packSizes: [{ grams: 250, price: 289, mrp: 339 }, { grams: 500, price: 499, mrp: 599 }],
    shortDesc: "Golden latte-inspired mix with turmeric, ginger and pepper.",
    longDesc: "Our take on the classic haldi-doodh, elevated with green gram, ginger and cardamom. Perfect nightcap.",
    benefits: ["Antioxidant support", "Bedtime friendly", "Anti-inflammatory"],
    ingredientSlugs: ["dry-ginger", "green-gram", "cardamom"],
    nutrition: nutritionCommon,
    howToUse: "1 tsp in warm milk before bed. Add honey if desired.",
    faq: baseFaq(),
    goalScore: { immunity: 9, seniors: 5 },
  },
  // PREGNANCY
  {
    slug: "pregnancy-mother-mix",
    name: "Mother's Nourish Mix",
    category: "pregnancy",
    tag: "Iron & folate rich",
    rating: 4.9, reviews: 706,
    image: IMG.women, gallery: [IMG.women],
    price: 599, mrp: 699,
    packSizes: [{ grams: 500, price: 599, mrp: 699 }],
    shortDesc: "Ragi, almond, dates and lotus seed for expecting mothers.",
    longDesc: "Formulated with gynaecologists — iron from ragi and dates, calcium from almonds, folate from green gram. Recommended for trimester 1 through post-partum.",
    benefits: ["Iron rich", "Folate & calcium", "Doctor formulated"],
    ingredientSlugs: ["ragi", "almond", "dates", "cardamom"],
    nutrition: nutritionCommon,
    howToUse: "2 tbsp with milk once daily. Discuss dosage with your doctor.",
    faq: baseFaq([{ q: "Is it safe throughout pregnancy?", a: "Yes, and post-delivery too. Please share ingredients with your obstetrician." }]),
    goalScore: { "womens-health": 10, protein: 6, immunity: 5 },
  },
  {
    slug: "womens-postpartum",
    name: "Post-Partum Recovery Mix",
    category: "pregnancy",
    rating: 4.8, reviews: 340,
    image: IMG.diabetic, gallery: [IMG.diabetic, IMG.women],
    price: 649, mrp: 749,
    packSizes: [{ grams: 500, price: 649, mrp: 749 }],
    shortDesc: "Traditional garbhini paak style blend with horse gram and palm jaggery.",
    longDesc: "A confinement-food style blend rooted in South-Indian post-partum practice. Warm, mineral-rich and gentle on digestion.",
    benefits: ["Post-natal recovery", "Lactation support", "Warming"],
    ingredientSlugs: ["horse-gram", "palm-jaggery", "cardamom"],
    nutrition: nutritionCommon,
    howToUse: "1 tbsp with warm milk, twice daily during the first 40 days post delivery.",
    faq: baseFaq(),
    goalScore: { "womens-health": 9, "weight-gain": 4 },
  },
  // DIABETES CARE
  {
    slug: "diabetic-care-mix",
    name: "Diabetic Care Mix",
    category: "diabetes-care",
    tag: "Doctor approved",
    rating: 4.9, reviews: 987,
    image: IMG.diabetic, gallery: [IMG.diabetic],
    price: 549, mrp: 649,
    packSizes: [{ grams: 500, price: 549, mrp: 649 }, { grams: 1000, price: 999, mrp: 1199 }],
    shortDesc: "Low-GI millet blend with no added sugar for stable morning sugars.",
    longDesc: "Foxtail millet, horse gram and fenugreek anchor this doctor-approved blend. Zero added sugar, zero jaggery — safe for daily use as advised by your physician.",
    benefits: ["Low glycemic index", "No added sugar", "Stable energy"],
    ingredientSlugs: ["foxtail-millet", "horse-gram", "dry-ginger"],
    nutrition: nutritionCommon,
    howToUse: "2 tbsp with unsweetened milk or water. Take once daily at breakfast.",
    faq: baseFaq([{ q: "Is it safe with metformin?", a: "Yes — no known interactions. Always check with your physician for personal dosage." }]),
    goalScore: { diabetes: 10, seniors: 6 },
  },
  {
    slug: "diabetic-morning-blend",
    name: "Diabetic Morning Blend",
    category: "diabetes-care",
    rating: 4.7, reviews: 302,
    image: IMG.immunity, gallery: [IMG.immunity, IMG.diabetic],
    price: 529, mrp: 629,
    packSizes: [{ grams: 500, price: 529, mrp: 629 }],
    shortDesc: "Foxtail millet & flax mix — start your day steady.",
    longDesc: "A lighter, savoury-leaning blend for those who prefer their breakfast unsweetened. Pairs beautifully with buttermilk.",
    benefits: ["Savoury option", "Fibre rich", "Sugar friendly"],
    ingredientSlugs: ["foxtail-millet", "green-gram"],
    nutrition: nutritionCommon,
    howToUse: "Mix 2 tbsp with buttermilk or unsweetened milk. Add salt and cumin to taste.",
    faq: baseFaq(),
    goalScore: { diabetes: 9, protein: 5 },
  },
  // PROTEIN
  {
    slug: "protein-power-mix",
    name: "Plant Protein Power Mix",
    category: "protein",
    tag: "20g protein",
    rating: 4.8, reviews: 668,
    image: IMG.kids, gallery: [IMG.kids, IMG.immunity],
    price: 649, mrp: 749,
    packSizes: [{ grams: 500, price: 649, mrp: 749 }, { grams: 1000, price: 1199, mrp: 1399 }],
    shortDesc: "20g plant protein per serving from horse gram, green gram and nuts.",
    longDesc: "A serious plant-protein blend for athletes and gym-goers. Complete amino profile, digestion-friendly and no isolate powders.",
    benefits: ["20g protein / 50g", "Complete aminos", "No isolates"],
    ingredientSlugs: ["horse-gram", "green-gram", "almond", "cashew", "foxtail-millet"],
    nutrition: nutritionCommon,
    howToUse: "1 heaped scoop (50g) blended with milk or water, post workout.",
    faq: baseFaq(),
    goalScore: { protein: 10, "weight-gain": 7 },
  },
  {
    slug: "protein-lite",
    name: "Everyday Protein Lite",
    category: "protein",
    rating: 4.6, reviews: 214,
    image: IMG.women, gallery: [IMG.women],
    price: 549, mrp: 649,
    packSizes: [{ grams: 500, price: 549, mrp: 649 }],
    shortDesc: "12g protein and gentle on digestion — for daily wellness, not just gym days.",
    longDesc: "Lower calorie, higher fibre, easy on the stomach. Great for post-40 muscle maintenance.",
    benefits: ["Gentle on stomach", "Daily use", "12g protein"],
    ingredientSlugs: ["green-gram", "foxtail-millet", "almond"],
    nutrition: nutritionCommon,
    howToUse: "2 tbsp with milk or water once daily.",
    faq: baseFaq(),
    goalScore: { protein: 8, seniors: 6, "womens-health": 5 },
  },
  // WOMEN'S HEALTH
  {
    slug: "womens-wellness",
    name: "Women's Wellness Mix",
    category: "womens-health",
    tag: "Iron rich",
    rating: 4.8, reviews: 1276,
    image: IMG.women, gallery: [IMG.women],
    price: 499, mrp: 599,
    packSizes: [{ grams: 250, price: 279, mrp: 339 }, { grams: 500, price: 499, mrp: 599 }],
    shortDesc: "Iron, calcium and shatavari-inspired blend for hormonal balance.",
    longDesc: "A gentle everyday blend for women — supports iron levels, energy through cycles, and clear skin.",
    benefits: ["Iron rich", "Hormonal balance", "Everyday energy"],
    ingredientSlugs: ["almond", "dates", "cardamom", "foxtail-millet", "dry-ginger"],
    nutrition: nutritionCommon,
    howToUse: "2 tbsp with milk daily. Ideal in the morning or evening.",
    faq: baseFaq(),
    goalScore: { "womens-health": 10, immunity: 5 },
  },
  {
    slug: "womens-glow",
    name: "Skin & Hair Glow Mix",
    category: "womens-health",
    rating: 4.7, reviews: 512,
    image: IMG.kids, gallery: [IMG.kids, IMG.women],
    price: 529, mrp: 629,
    packSizes: [{ grams: 500, price: 529, mrp: 629 }],
    shortDesc: "Almond, flax and cardamom for skin, hair and inner glow.",
    longDesc: "Beauty from within — biotin-rich almonds, omega-3s and antioxidant spices.",
    benefits: ["Skin & hair support", "Antioxidant rich", "Omega-3s"],
    ingredientSlugs: ["almond", "cardamom", "dates"],
    nutrition: nutritionCommon,
    howToUse: "1 tbsp with milk, once daily. Best before bed.",
    faq: baseFaq(),
    goalScore: { "womens-health": 9, immunity: 4 },
  },
  // SENIOR NUTRITION
  {
    slug: "senior-strength",
    name: "Senior Strength Mix",
    category: "senior-nutrition",
    tag: "Bone health",
    rating: 4.8, reviews: 452,
    image: IMG.diabetic, gallery: [IMG.diabetic, IMG.immunity],
    price: 579, mrp: 679,
    packSizes: [{ grams: 500, price: 579, mrp: 679 }],
    shortDesc: "Calcium and joint-friendly blend for adults 55+.",
    longDesc: "High-calcium ragi with dry ginger and cashew — easy to digest and supports bone density and joint comfort.",
    benefits: ["Bone density", "Joint support", "Easy digest"],
    ingredientSlugs: ["ragi", "cashew", "dry-ginger", "dates"],
    nutrition: nutritionCommon,
    howToUse: "1 tbsp with warm milk twice daily.",
    faq: baseFaq(),
    goalScore: { seniors: 10, immunity: 5 },
  },
  {
    slug: "senior-daily-mix",
    name: "Senior Daily Wellness",
    category: "senior-nutrition",
    rating: 4.6, reviews: 234,
    image: IMG.immunity, gallery: [IMG.immunity],
    price: 499, mrp: 599,
    packSizes: [{ grams: 500, price: 499, mrp: 599 }],
    shortDesc: "A lighter, gentle blend for daily vitality after 60.",
    longDesc: "A soft-textured, lower-fat version of Senior Strength. Naturally sweetened with palm jaggery and green gram.",
    benefits: ["Gentle nutrition", "Slow-release energy", "Digestion friendly"],
    ingredientSlugs: ["green-gram", "palm-jaggery", "ragi"],
    nutrition: nutritionCommon,
    howToUse: "1 tbsp with warm milk daily.",
    faq: baseFaq(),
    goalScore: { seniors: 9, diabetes: 4 },
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
export function getIngredient(slug: string) {
  return ingredients.find((i) => i.slug === slug);
}
export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
export function productsInCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}
export function productsUsingIngredient(ingSlug: string) {
  return products.filter((p) => p.ingredientSlugs.includes(ingSlug));
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const FREE_SHIPPING_THRESHOLD = 499;
export const FLAT_SHIPPING = 49;

export const COUPONS: Record<string, { off: number; label: string }> = {
  POUSHTIQ10: { off: 0.1, label: "10% off with POUSHTIQ10" },
  WELCOME50: { off: 50, label: "₹50 off welcome offer" },
};