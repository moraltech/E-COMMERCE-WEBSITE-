"use client";

import Link from "next/link";
import { useUIStore } from "@/store/ui-store";

export default function AccountWishlistPage() {
  const wishlist = useUIStore((state) => state.wishlist);

  return (
    <div className="rounded border border-gray-200 p-5">
      <h1 className="text-2xl font-semibold">Wishlist</h1>
      {wishlist.length === 0 ? (
        <p className="mt-3 text-sm text-gray-600">No products in wishlist yet.</p>
      ) : (
        <div className="mt-3 space-y-2 text-sm">
          {wishlist.map((id) => (
            <div key={id} className="rounded border p-3">
              Product ID: {id}
            </div>
          ))}
          <p className="text-xs text-gray-500">
            Tip: Integrate full product lookup by loading wishlist product details from `/api/wishlist`.
          </p>
        </div>
      )}
      <Link href="/shop" className="btn-outline mt-4">
        Continue Shopping
      </Link>
    </div>
  );
}
