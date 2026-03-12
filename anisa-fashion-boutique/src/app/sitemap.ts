import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/constants";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date() },
    { url: `${SITE_URL}/shop`, lastModified: new Date() },
    { url: `${SITE_URL}/cart`, lastModified: new Date() },
    { url: `${SITE_URL}/checkout`, lastModified: new Date() },
  ];
  try {
    const [products, categories] = await Promise.all([
      prisma.product.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } }),
      prisma.category.findMany({ select: { slug: true, updatedAt: true } }),
    ]);

    products.forEach((product) => {
      pages.push({
        url: `${SITE_URL}/product/${product.slug}`,
        lastModified: product.updatedAt,
        changeFrequency: "weekly",
      });
    });

    categories.forEach((category) => {
      pages.push({
        url: `${SITE_URL}/shop?category=${category.slug}`,
        lastModified: category.updatedAt,
        changeFrequency: "weekly",
      });
    });
  } catch {
    // Keep sitemap generation resilient when DB is unavailable at build time.
  }

  return pages;
}
