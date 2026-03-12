import type { Metadata } from "next";
import Link from "next/link";
import { FilterSidebar } from "@/components/product/filter-sidebar";
import { ProductCard } from "@/components/product/product-card";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse premium ANISA collections with advanced filters and sorting.",
};

type ShopProps = {
  searchParams: Promise<Record<string, string | undefined>>;
};

export default async function ShopPage({ searchParams }: ShopProps) {
  const params = await searchParams;
  const page = Number(params.page ?? "1") || 1;
  const pageSize = Number(params.pageSize ?? "12") || 12;
  const sort = params.sort ?? "featured";

  const result = await getProducts({
    category: params.category,
    search: params.search,
    size: params.size,
    color: params.color,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    brand: params.brand,
    occasion: params.occasion,
    style: params.style,
    sort,
    page,
    pageSize,
  });

  const baseParams = new URLSearchParams(
    Object.entries(params).reduce<Record<string, string>>((acc, [key, value]) => {
      if (value && key !== "page") acc[key] = value;
      return acc;
    }, {}),
  );

  return (
    <main className="container-x py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Shop</h1>
          <p className="text-sm text-gray-500">{result.total} products</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span>Sort by:</span>
          <Link className={sort === "featured" ? "font-semibold" : "text-gray-600"} href={`/shop?${new URLSearchParams({ ...Object.fromEntries(baseParams), sort: "featured" }).toString()}`}>
            Featured
          </Link>
          <Link className={sort === "newest" ? "font-semibold" : "text-gray-600"} href={`/shop?${new URLSearchParams({ ...Object.fromEntries(baseParams), sort: "newest" }).toString()}`}>
            Newest
          </Link>
          <Link className={sort === "price_asc" ? "font-semibold" : "text-gray-600"} href={`/shop?${new URLSearchParams({ ...Object.fromEntries(baseParams), sort: "price_asc" }).toString()}`}>
            Price Low → High
          </Link>
          <Link className={sort === "price_desc" ? "font-semibold" : "text-gray-600"} href={`/shop?${new URLSearchParams({ ...Object.fromEntries(baseParams), sort: "price_desc" }).toString()}`}>
            Price High → Low
          </Link>
          <Link className={sort === "best_selling" ? "font-semibold" : "text-gray-600"} href={`/shop?${new URLSearchParams({ ...Object.fromEntries(baseParams), sort: "best_selling" }).toString()}`}>
            Best Selling
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <FilterSidebar />
        <section className="space-y-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {result.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-gray-200 pt-4">
            <Link
              className={`rounded border px-4 py-2 text-sm ${page <= 1 ? "pointer-events-none opacity-40" : ""}`}
              href={`/shop?${new URLSearchParams({ ...Object.fromEntries(baseParams), page: String(page - 1) }).toString()}`}
            >
              Previous
            </Link>
            <p className="text-sm text-gray-500">
              Page {result.page} of {Math.max(result.totalPages, 1)}
            </p>
            <Link
              className={`rounded border px-4 py-2 text-sm ${page >= result.totalPages ? "pointer-events-none opacity-40" : ""}`}
              href={`/shop?${new URLSearchParams({ ...Object.fromEntries(baseParams), page: String(page + 1) }).toString()}`}
            >
              Next
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
