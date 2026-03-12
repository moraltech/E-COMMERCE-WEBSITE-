"use client";

import Image from "next/image";
import Link from "next/link";
import { currency } from "@/lib/utils";
import { useUIStore } from "@/store/ui-store";

type ProductCardProps = {
  product: {
    id: string;
    slug: string;
    name: string;
    brand: string;
    price: unknown;
    salePrice: unknown;
    images: { url: string; altText: string | null }[];
  };
};

function decimalToNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "string") return Number(value);
  if (value && typeof value === "object" && "toString" in value) return Number(value.toString());
  return 0;
}

export function ProductCard({ product }: ProductCardProps) {
  const toggleWishlist = useUIStore((state) => state.toggleWishlist);
  const wishlist = useUIStore((state) => state.wishlist);
  const active = wishlist.includes(product.id);

  const price = decimalToNumber(product.price);
  const salePrice = product.salePrice ? decimalToNumber(product.salePrice) : null;
  const image = product.images[0]?.url ?? "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop";

  return (
    <article className="card-hover group relative overflow-hidden rounded-md border border-gray-200 bg-white">
      <button
        className="absolute right-3 top-3 z-10 rounded-full bg-white/90 px-2 py-1 text-xs shadow"
        onClick={() => toggleWishlist(product.id)}
        aria-label="Toggle wishlist"
      >
        {active ? "♥" : "♡"}
      </button>
      <Link href={`/product/${product.slug}`}>
        <div className="relative h-[320px] w-full overflow-hidden bg-gray-100">
          <Image
            src={image}
            alt={product.images[0]?.altText ?? product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </div>
      </Link>
      <div className="space-y-2 p-4">
        <p className="text-xs uppercase tracking-wide text-gray-500">{product.brand}</p>
        <Link href={`/product/${product.slug}`} className="block line-clamp-2 text-sm font-semibold">
          {product.name}
        </Link>
        <div className="flex items-center gap-2">
          {salePrice ? (
            <>
              <span className="text-sm font-semibold">{currency(salePrice)}</span>
              <span className="text-xs text-gray-400 line-through">{currency(price)}</span>
            </>
          ) : (
            <span className="text-sm font-semibold">{currency(price)}</span>
          )}
        </div>
      </div>
    </article>
  );
}
