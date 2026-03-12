import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";

type ProductSectionProps = {
  title: string;
  href: string;
  products: Array<{
    id: string;
    slug: string;
    name: string;
    brand: string;
    price: unknown;
    salePrice: unknown;
    images: { url: string; altText: string | null }[];
  }>;
};

export function ProductSection({ title, href, products }: ProductSectionProps) {
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold md:text-2xl">{title}</h2>
        <Link href={href} className="text-sm font-medium text-gray-600 hover:text-black">
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
