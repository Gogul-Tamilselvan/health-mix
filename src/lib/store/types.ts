export type CategorySlug =
  | "kids-growth"
  | "weight-gain"
  | "immunity"
  | "pregnancy"
  | "diabetes-care"
  | "protein"
  | "womens-health"
  | "senior-nutrition";

export type PackSize = { grams: number; price: number; mrp: number };

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  tag?: string;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  price: number;
  mrp: number;
  packSizes: PackSize[];
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  ingredientSlugs: string[];
  nutrition: { label: string; value: string }[];
  howToUse: string;
  faq: { q: string; a: string }[];
  goalScore: Partial<Record<GoalKey, number>>;
};

export type GoalKey =
  | "weight-gain"
  | "kids-growth"
  | "immunity"
  | "pregnancy"
  | "diabetes"
  | "protein"
  | "womens-health"
  | "seniors";

export type Ingredient = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  benefits: string[];
  sourcing: string;
  usedIn: string[]; // product slugs
  story: string;
};

export type CartItem = { productId: string; qty: number; grams: number };

export type Address = {
  id: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
};

export type Order = {
  id: string;
  createdAt: number;
  items: (CartItem & { name: string; image: string; price: number })[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  address: Address;
  paymentMethod: "cod" | "card" | "upi";
  status: "Processing" | "Shipped" | "Delivered";
};

export type User = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  addresses: Address[];
  orders: Order[];
};