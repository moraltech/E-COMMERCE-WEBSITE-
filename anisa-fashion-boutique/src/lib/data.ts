import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function getHomepageData() {
  const [featured, trending, newArrivals, categories, heroBlock] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true, isFeatured: true },
      include: { images: true, category: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.product.findMany({
      where: { isActive: true, isTrending: true },
      include: { images: true, category: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.product.findMany({
      where: { isActive: true, isNewArrival: true },
      include: { images: true, category: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.category.findMany({
      where: { isHighlighted: true },
      orderBy: { displayOrder: "asc" },
      take: 5,
    }),
    prisma.contentBlock.findUnique({ where: { key: "homepage.hero" } }),
  ]);

  const heroSlides = ((heroBlock?.content as { slides?: unknown[] })?.slides ?? []).filter(
    (slide): slide is {
      title: string;
      subtitle: string;
      ctaText: string;
      ctaUrl: string;
      image: string;
    } =>
      !!slide &&
      typeof slide === "object" &&
      "title" in slide &&
      "subtitle" in slide &&
      "ctaText" in slide &&
      "ctaUrl" in slide &&
      "image" in slide,
  );

  return {
    featured,
    trending,
    newArrivals,
    categories,
    heroSlides,
  };
}

export async function getProducts(filters: {
  category?: string;
  search?: string;
  size?: string;
  color?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  occasion?: string;
  style?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
}) {
  const {
    category,
    search,
    size,
    color,
    minPrice,
    maxPrice,
    brand,
    occasion,
    style,
    sort = "featured",
    page = 1,
    pageSize = 12,
  } = filters;

  const where: Prisma.ProductWhereInput = {
    isActive: true,
    ...(category ? { category: { slug: category } } : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
            { brand: { contains: search, mode: "insensitive" } },
          ],
        }
      : {}),
    ...(brand ? { brand: { equals: brand, mode: "insensitive" } } : {}),
    ...(occasion ? { occasion: { equals: occasion, mode: "insensitive" } } : {}),
    ...(style ? { style: { equals: style, mode: "insensitive" } } : {}),
    ...(size || color
      ? {
          variants: {
            some: {
              ...(size ? { size } : {}),
              ...(color ? { color } : {}),
            },
          },
        }
      : {}),
    ...((minPrice !== undefined || maxPrice !== undefined) && {
      price: {
        ...(minPrice !== undefined ? { gte: minPrice } : {}),
        ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
      },
    }),
  };

  const orderBy: Prisma.ProductOrderByWithRelationInput =
    sort === "newest"
      ? { createdAt: "desc" }
      : sort === "price_asc"
        ? { price: "asc" }
        : sort === "price_desc"
          ? { price: "desc" }
          : sort === "best_selling"
            ? { orderItems: { _count: "desc" } }
            : { isFeatured: "desc" };

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { images: true, category: true, variants: true },
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    items,
    total,
    totalPages: Math.ceil(total / pageSize),
    page,
    pageSize,
  };
}
