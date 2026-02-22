export const SUBCATEGORIES = [
  "Shoes",
  "Jewelry",
  "Shirts",
  "Dresses",
  "Formal",
  "Fragrances",
  "Tops",
  "Trousers",
  "Knitwear",
  "Accessories",
  "Bags",
  "Skincare",
  "Makeup",
] as const;

export const STORES = [
  "OneStore",
  "Everlane",
  "COS",
  "Patagonia",
  "Zara",
  "Reformation",
  "Uniqlo",
  "Mejuri",
  "Suitsupply",
  "Aesop",
] as const;

export const MATERIALS = [
  "Cotton",
  "Silk",
  "Linen",
  "Wool",
  "Leather",
  "Cashmere",
  "Canvas",
  "Silver",
  "Mixed",
] as const;

export const SIZES = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "28",
  "30",
  "32",
  "34",
  "2",
  "4",
  "6",
  "8",
  "10",
  "12",
  "36",
  "37",
  "38",
  "39",
  "40",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
  "50ml",
  "One Size",
] as const;

export const PRICE_RANGES = [
  { label: "Under $50", min: 0, max: 50 },
  { label: "$50 – $100", min: 50, max: 100 },
  { label: "$100 – $200", min: 100, max: 200 },
  { label: "$200+", min: 200, max: null },
] as const;

export type ShopFiltersParams = {
  category?: string;
  price_min?: string;
  price_max?: string;
  store?: string[];
  material?: string[];
  size?: string[];
  subcategory?: string[];
};
