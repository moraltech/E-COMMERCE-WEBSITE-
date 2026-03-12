import { PrismaClient, Role } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is required for seeding.");
}
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const categories = [
  { name: "Women", slug: "women", isHighlighted: true, displayOrder: 1 },
  { name: "Men", slug: "men", isHighlighted: true, displayOrder: 2 },
  { name: "Kids", slug: "kids", isHighlighted: true, displayOrder: 3 },
  { name: "Beauty", slug: "beauty", isHighlighted: true, displayOrder: 4 },
  { name: "Sport", slug: "sport", isHighlighted: true, displayOrder: 5 },
];

const products = [
  {
    name: "Luna Satin Evening Dress",
    slug: "luna-satin-evening-dress",
    sku: "ANISA-W-001",
    brand: "ANISA Studio",
    description: "Statement satin gown with a silhouette made for evening glamour.",
    fabricCare: "100% polyester satin. Dry clean only.",
    style: "Elegant",
    occasion: "Party",
    gender: "Women",
    categorySlug: "women",
    price: "189.00",
    salePrice: "149.00",
    stock: 40,
    isFeatured: true,
    isNewArrival: true,
    isTrending: true,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1400&auto=format&fit=crop",
    ],
    variants: [
      { size: "S", color: "Black", stock: 12, skuSuffix: "SB", priceDelta: "0" },
      { size: "M", color: "Black", stock: 14, skuSuffix: "MB", priceDelta: "0" },
      { size: "L", color: "Emerald", stock: 14, skuSuffix: "LE", priceDelta: "8.00" },
    ],
  },
  {
    name: "Tailored Urban Blazer",
    slug: "tailored-urban-blazer",
    sku: "ANISA-W-002",
    brand: "ANISA Studio",
    description: "A structured blazer designed for desk-to-dinner versatility.",
    fabricCare: "Wool blend. Steam and dry clean.",
    style: "Smart Casual",
    occasion: "Work",
    gender: "Women",
    categorySlug: "women",
    price: "129.00",
    salePrice: null,
    stock: 28,
    isFeatured: true,
    isNewArrival: false,
    isTrending: true,
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1400&auto=format&fit=crop",
    ],
    variants: [
      { size: "S", color: "Beige", stock: 8, skuSuffix: "SBE", priceDelta: "0" },
      { size: "M", color: "Beige", stock: 10, skuSuffix: "MBE", priceDelta: "0" },
      { size: "L", color: "Navy", stock: 10, skuSuffix: "LNA", priceDelta: "0" },
    ],
  },
  {
    name: "Signature Knit Polo",
    slug: "signature-knit-polo",
    sku: "ANISA-M-001",
    brand: "ANISA Man",
    description: "Premium knit polo in breathable cotton for all-day comfort.",
    fabricCare: "Machine wash cold.",
    style: "Minimal",
    occasion: "Casual",
    gender: "Men",
    categorySlug: "men",
    price: "79.00",
    salePrice: "59.00",
    stock: 52,
    isFeatured: false,
    isNewArrival: true,
    isTrending: true,
    images: [
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=1400&auto=format&fit=crop",
    ],
    variants: [
      { size: "M", color: "White", stock: 20, skuSuffix: "MWH", priceDelta: "0" },
      { size: "L", color: "White", stock: 16, skuSuffix: "LWH", priceDelta: "0" },
      { size: "XL", color: "Black", stock: 16, skuSuffix: "XLB", priceDelta: "2.00" },
    ],
  },
  {
    name: "Comfy Kids Set",
    slug: "comfy-kids-set",
    sku: "ANISA-K-001",
    brand: "ANISA Kids",
    description: "Soft two-piece set for energetic everyday play.",
    fabricCare: "Machine wash gentle.",
    style: "Streetwear",
    occasion: "Casual",
    gender: "Kids",
    categorySlug: "kids",
    price: "49.00",
    salePrice: null,
    stock: 70,
    isFeatured: false,
    isNewArrival: true,
    isTrending: false,
    images: [
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=1400&auto=format&fit=crop",
    ],
    variants: [
      { size: "4Y", color: "Blue", stock: 24, skuSuffix: "4YB", priceDelta: "0" },
      { size: "6Y", color: "Blue", stock: 24, skuSuffix: "6YB", priceDelta: "0" },
      { size: "8Y", color: "Pink", stock: 22, skuSuffix: "8YP", priceDelta: "0" },
    ],
  },
  {
    name: "Glow Finish Serum",
    slug: "glow-finish-serum",
    sku: "ANISA-B-001",
    brand: "ANISA Beauty",
    description: "Hydrating serum for luminous skin with a silky finish.",
    fabricCare: "Store below 30°C. Avoid direct sunlight.",
    style: "Beauty",
    occasion: "Daily",
    gender: "Beauty",
    categorySlug: "beauty",
    price: "35.00",
    salePrice: "29.00",
    stock: 90,
    isFeatured: true,
    isNewArrival: false,
    isTrending: true,
    images: [
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1400&auto=format&fit=crop",
    ],
    variants: [{ size: "50ml", color: "Default", stock: 90, skuSuffix: "50D", priceDelta: "0" }],
  },
  {
    name: "Performance Flex Leggings",
    slug: "performance-flex-leggings",
    sku: "ANISA-S-001",
    brand: "ANISA Sport",
    description: "High-stretch sport leggings with sculpting compression.",
    fabricCare: "Machine wash cold. Line dry.",
    style: "Activewear",
    occasion: "Workout",
    gender: "Sport",
    categorySlug: "sport",
    price: "69.00",
    salePrice: "55.00",
    stock: 64,
    isFeatured: true,
    isNewArrival: true,
    isTrending: true,
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1400&auto=format&fit=crop",
    ],
    variants: [
      { size: "S", color: "Black", stock: 20, skuSuffix: "SB", priceDelta: "0" },
      { size: "M", color: "Black", stock: 24, skuSuffix: "MB", priceDelta: "0" },
      { size: "L", color: "Olive", stock: 20, skuSuffix: "LO", priceDelta: "0" },
    ],
  },
];

async function main() {
  const adminPasswordHash = await bcrypt.hash("Admin@12345", 12);
  const customerPasswordHash = await bcrypt.hash("Customer@12345", 12);

  await prisma.user.upsert({
    where: { email: "admin@anisa.com" },
    update: {},
    create: {
      email: "admin@anisa.com",
      firstName: "ANISA",
      lastName: "Admin",
      passwordHash: adminPasswordHash,
      role: Role.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { email: "customer@anisa.com" },
    update: {},
    create: {
      email: "customer@anisa.com",
      firstName: "Fashion",
      lastName: "Customer",
      passwordHash: customerPasswordHash,
      role: Role.CUSTOMER,
    },
  });

  const categoryMap = new Map<string, string>();
  for (const category of categories) {
    const saved = await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
    categoryMap.set(category.slug, saved.id);
  }

  for (const product of products) {
    const categoryId = categoryMap.get(product.categorySlug);
    if (!categoryId) continue;

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        sku: product.sku,
        brand: product.brand,
        description: product.description,
        fabricCare: product.fabricCare,
        style: product.style,
        occasion: product.occasion,
        gender: product.gender,
        categoryId,
        price: product.price,
        salePrice: product.salePrice,
        stock: product.stock,
        isFeatured: product.isFeatured,
        isNewArrival: product.isNewArrival,
        isTrending: product.isTrending,
      },
      create: {
        name: product.name,
        slug: product.slug,
        sku: product.sku,
        brand: product.brand,
        description: product.description,
        fabricCare: product.fabricCare,
        style: product.style,
        occasion: product.occasion,
        gender: product.gender,
        categoryId,
        price: product.price,
        salePrice: product.salePrice,
        stock: product.stock,
        isFeatured: product.isFeatured,
        isNewArrival: product.isNewArrival,
        isTrending: product.isTrending,
        images: {
          create: product.images.map((url, idx) => ({
            url,
            altText: product.name,
            sortOrder: idx,
          })),
        },
        variants: {
          create: product.variants,
        },
      },
      include: {
        images: true,
      },
    });
  }

  await prisma.coupon.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: {
      code: "WELCOME10",
      description: "10% off first order",
      discountPercent: 10,
      isActive: true,
    },
  });

  await prisma.contentBlock.upsert({
    where: { key: "homepage.hero" },
    update: {},
    create: {
      key: "homepage.hero",
      title: "Homepage Hero",
      content: {
        slides: [
          {
            title: "New Season Drop",
            subtitle: "Own your runway look",
            ctaText: "Shop Women",
            ctaUrl: "/shop?category=women",
            image:
              "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop",
          },
          {
            title: "Street Luxe for Him",
            subtitle: "Tailored comfort meets edge",
            ctaText: "Shop Men",
            ctaUrl: "/shop?category=men",
            image:
              "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1600&auto=format&fit=crop",
          },
        ],
      },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
