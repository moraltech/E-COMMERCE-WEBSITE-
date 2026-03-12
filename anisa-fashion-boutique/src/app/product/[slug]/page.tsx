import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductSection } from "@/components/home/product-section";
import { ProductDetailClient } from "@/components/product/product-detail-client";
import { RecentlyViewed } from "@/components/product/recently-viewed";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/constants";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { images: true },
  });
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.description.slice(0, 155),
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.images[0]?.url ?? "" }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { images: true, variants: true, reviews: true, category: true },
  });

  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: { categoryId: product.categoryId, id: { not: product.id }, isActive: true },
    include: { images: true },
    take: 4,
  });

  const rating =
    product.reviews.length === 0
      ? null
      : product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((image) => image.url),
    description: product.description,
    sku: product.sku,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: Number(product.salePrice ?? product.price),
      availability:
        product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${SITE_URL}/product/${product.slug}`,
    },
    aggregateRating: rating
      ? {
          "@type": "AggregateRating",
          ratingValue: rating.toFixed(1),
          reviewCount: product.reviews.length,
        }
      : undefined,
  };

  return (
    <main className="container-x space-y-8 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <ProductDetailClient product={product} />

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded border border-gray-200 p-4">
          <h2 className="text-lg font-semibold">Description</h2>
          <p className="mt-2 text-sm text-gray-600">{product.description}</p>
        </div>
        <div className="rounded border border-gray-200 p-4">
          <h2 className="text-lg font-semibold">Fabric & Care</h2>
          <p className="mt-2 text-sm text-gray-600">{product.fabricCare}</p>
        </div>
      </section>

      <section className="rounded border border-gray-200 p-4">
        <h2 className="text-lg font-semibold">Customer reviews</h2>
        {product.reviews.length === 0 ? (
          <p className="mt-2 text-sm text-gray-600">No reviews yet.</p>
        ) : (
          <div className="mt-3 space-y-3">
            {product.reviews.slice(0, 4).map((review) => (
              <div key={review.id} className="border-b border-gray-100 pb-3">
                <p className="text-sm font-semibold">{review.title}</p>
                <p className="text-xs text-gray-500">Rating: {review.rating}/5</p>
                <p className="mt-1 text-sm text-gray-600">{review.body}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <RecentlyViewed product={{ slug: product.slug, name: product.name }} />

      {related.length > 0 && (
        <ProductSection title="Related Products" href={`/shop?category=${product.category.slug}`} products={related} />
      )}
    </main>
  );
}
