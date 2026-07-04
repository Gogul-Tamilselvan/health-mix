import heroPouch from "@/assets/hero-pouch.jpg";
import brandStory from "@/assets/brand-story.jpg";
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
import recDosa from "@/assets/recipe-dosa.jpg";
import recPorridge from "@/assets/recipe-porridge.jpg";
import recSmoothie from "@/assets/recipe-smoothie.jpg";
import recLaddu from "@/assets/recipe-laddu.jpg";
import recPancake from "@/assets/recipe-pancake.jpg";
import recEnergy from "@/assets/recipe-energyballs.jpg";

export const images = {
  heroPouch,
  brandStory,
};

export const goals = [
  { name: "Kids Growth", emoji: "🌱" },
  { name: "Weight Gain", emoji: "🥣" },
  { name: "Immunity", emoji: "🛡️" },
  { name: "Pregnancy", emoji: "🤱" },
  { name: "Diabetes Care", emoji: "🩺" },
  { name: "Protein", emoji: "💪" },
  { name: "Women's Health", emoji: "🌸" },
  { name: "Senior Nutrition", emoji: "🌾" },
];

export const bestSellers = [
  {
    name: "Kids Growth Mix",
    tag: "Bestseller",
    benefits: ["Bone strength", "Brain development"],
    price: 449,
    strike: 549,
    rating: 4.9,
    reviews: 2148,
    image: prodKids,
  },
  {
    name: "Women's Wellness",
    tag: "New",
    benefits: ["Iron rich", "Hormonal balance"],
    price: 499,
    strike: 599,
    rating: 4.8,
    reviews: 1276,
    image: prodWomen,
  },
  {
    name: "Diabetic Care Mix",
    tag: "Doctor approved",
    benefits: ["Low GI", "No added sugar"],
    price: 549,
    strike: 649,
    rating: 4.9,
    reviews: 987,
    image: prodDiabetic,
  },
  {
    name: "Immunity Boost",
    tag: "Ayurvedic",
    benefits: ["Herbal blend", "Daily strength"],
    price: 479,
    strike: 579,
    rating: 4.8,
    reviews: 1533,
    image: prodImmunity,
  },
];

export const ingredients = [
  { name: "Ragi", note: "Finger Millet", image: ingRagi },
  { name: "Foxtail Millet", note: "Rich in fiber", image: ingFoxtail },
  { name: "Almond", note: "Brain fuel", image: ingAlmond },
  { name: "Dates", note: "Natural sweetener", image: ingDates },
  { name: "Cardamom", note: "Aromatic Ayurvedic", image: ingCardamom },
  { name: "Dry Ginger", note: "Digestive warmth", image: ingGinger },
  { name: "Cashew", note: "Creamy protein", image: ingCashew },
  { name: "Palm Jaggery", note: "Mineral rich", image: ingJaggery },
  { name: "Horse Gram", note: "Ancient superfood", image: ingHorsegram },
  { name: "Green Gram", note: "Plant protein", image: ingGreengram },
];

export const recipes = [
  { name: "Health Mix Dosa", time: "20 min", image: recDosa },
  { name: "Health Mix Porridge", time: "10 min", image: recPorridge },
  { name: "Health Mix Smoothie", time: "5 min", image: recSmoothie },
  { name: "Health Mix Laddu", time: "30 min", image: recLaddu },
  { name: "Health Mix Pancake", time: "15 min", image: recPancake },
  { name: "Energy Balls", time: "15 min", image: recEnergy },
];

export const testimonials = [
  {
    quote:
      "My son used to skip breakfast every day. Now he asks for his Poushtiq porridge before school. It has genuinely changed our mornings.",
    name: "Priya Ramesh",
    place: "Bengaluru",
  },
  {
    quote:
      "As a gynaecologist I recommend Poushtiq's Women's Wellness mix to my post-partum patients. Clean ingredients and honest labelling.",
    name: "Dr. Anitha K.",
    place: "Chennai",
  },
  {
    quote:
      "Three months of the Diabetic Care mix and my morning sugar readings are steadier than they've been in years. Tastes like childhood.",
    name: "Suresh Iyer",
    place: "Coimbatore",
  },
];

export const blogPosts = [
  { title: "Why Ragi is called the Ayurvedic superfood", read: "6 min read", cat: "Nutrition" },
  { title: "The forgotten millets of South India", read: "8 min read", cat: "Heritage" },
  { title: "Best breakfast habits for growing kids", read: "5 min read", cat: "Kids" },
  { title: "Protein rich Indian foods you already own", read: "4 min read", cat: "Wellness" },
];

export const floatingChips = [
  { label: "Ragi", top: "6%", left: "-6%" },
  { label: "Almond", top: "20%", right: "-4%" },
  { label: "Dates", bottom: "22%", left: "-8%" },
  { label: "Cardamom", top: "42%", right: "-10%" },
  { label: "Dry Ginger", bottom: "8%", right: "-2%" },
  { label: "Cashew", top: "60%", left: "-10%" },
];