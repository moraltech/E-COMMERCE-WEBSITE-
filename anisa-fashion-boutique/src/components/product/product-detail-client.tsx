"use client";

import { useMemo, useState } from "react";
import { currency } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useUIStore } from "@/store/ui-store";

type Variant = {
  size: string;
  color: string;
  stock: number;
};

type ProductDetailClientProps = {
  product: {
    id: string;
    name: string;
    sku: string;
    price: unknown;
    salePrice: unknown;
    images: { url: string; altText: string | null }[];
    variants: Variant[];
  };
};

function decimalToNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "string") return Number(value);
  if (value && typeof value === "object" && "toString" in value) return Number(value.toString());
  return 0;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useUIStore((state) => state.toggleWishlist);
  const wishlist = useUIStore((state) => state.wishlist);
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product.variants[0]?.size ?? "");
  const [color, setColor] = useState(product.variants[0]?.color ?? "");
  const [qty, setQty] = useState(1);

  const sizes = useMemo(() => Array.from(new Set(product.variants.map((v) => v.size))), [product.variants]);
  const colors = useMemo(() => Array.from(new Set(product.variants.map((v) => v.color))), [product.variants]);
  const price = decimalToNumber(product.salePrice ?? product.price);
  const hasSalePrice = product.salePrice !== null && product.salePrice !== undefined;

  function addToCart() {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.images[0]?.url,
      sku: product.sku,
      price,
      quantity: qty,
      size,
      color,
    });
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-3">
        <div className="group relative h-[420px] overflow-hidden rounded-md border border-gray-200 bg-gray-100 md:h-[560px]">
          {/* zoom-on-hover experience */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[activeImage]?.url}
            alt={product.images[activeImage]?.altText ?? product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {product.images.map((image, index) => (
            <button
              key={image.url}
              className={`overflow-hidden rounded border ${activeImage === index ? "border-black" : "border-gray-200"}`}
              onClick={() => setActiveImage(index)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.url} alt={image.altText ?? product.name} className="h-20 w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <h1 className="text-3xl font-semibold">{product.name}</h1>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-semibold">{currency(price)}</span>
          {hasSalePrice && (
            <span className="text-sm text-gray-400 line-through">{currency(decimalToNumber(product.price))}</span>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">Size</label>
            <select className="w-full rounded border px-3 py-2" value={size} onChange={(e) => setSize(e.target.value)}>
              {sizes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Color</label>
            <select
              className="w-full rounded border px-3 py-2"
              value={color}
              onChange={(event) => setColor(event.target.value)}
            >
              {colors.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Quantity</label>
            <input
              type="number"
              min={1}
              max={20}
              className="w-full rounded border px-3 py-2"
              value={qty}
              onChange={(event) => setQty(Number(event.target.value))}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" onClick={addToCart}>
            Add to Cart
          </button>
          <button className="btn-outline" onClick={addToCart}>
            Buy Now
          </button>
          <button
            className="btn-outline"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Add to wishlist"
          >
            {wishlist.includes(product.id) ? "Wishlisted ♥" : "Wishlist ♡"}
          </button>
        </div>

        <div className="rounded border border-gray-200 p-4 text-sm text-gray-600">
          <h3 className="font-semibold text-black">Size Guide</h3>
          <p className="mt-2">Fits true to size. Choose your regular fit for best comfort.</p>
        </div>
      </div>
    </div>
  );
}
