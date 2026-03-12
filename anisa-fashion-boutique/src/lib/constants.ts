export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "ANISA Fashion Boutique";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const NAV_CATEGORIES = [
  { label: "Women", href: "/shop?category=women", sub: ["Dresses", "Tops", "Denim", "Outerwear"] },
  { label: "Men", href: "/shop?category=men", sub: ["Shirts", "Pants", "Blazers", "Essentials"] },
  { label: "Kids", href: "/shop?category=kids", sub: ["Girls", "Boys", "Baby", "School"] },
  { label: "Beauty", href: "/shop?category=beauty", sub: ["Skincare", "Makeup", "Hair", "Body"] },
  { label: "Sport", href: "/shop?category=sport", sub: ["Leggings", "Sets", "Tops", "Accessories"] },
];

export const CURRENCIES = ["USD", "EUR", "GBP", "AED"];
export const LANGUAGES = ["EN", "AR", "FR"];
