"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ViewedProduct = { slug: string; name: string };

export function RecentlyViewed({ product }: { product: ViewedProduct }) {
  const [items, setItems] = useState<ViewedProduct[]>([]);

  useEffect(() => {
    const key = "anisa-recently-viewed";
    const parsed = JSON.parse(localStorage.getItem(key) ?? "[]") as ViewedProduct[];
    const next = [product, ...parsed.filter((p) => p.slug !== product.slug)].slice(0, 6);
    localStorage.setItem(key, JSON.stringify(next));
    queueMicrotask(() => setItems(next.filter((p) => p.slug !== product.slug)));
  }, [product]);

  if (items.length === 0) return null;
  return (
    <section className="rounded border border-gray-200 p-4">
      <h3 className="text-base font-semibold">Recently viewed</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <Link key={item.slug} href={`/product/${item.slug}`} className="rounded border px-3 py-1 text-sm">
            {item.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
