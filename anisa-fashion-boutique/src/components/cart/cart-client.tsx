"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { currency } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

export function CartClient() {
  const [coupon, setCoupon] = useState("");
  const items = useCartStore((state) => state.items);
  const updateQty = useCartStore((state) => state.updateQty);
  const removeItem = useCartStore((state) => state.removeItem);
  const applyCoupon = useCartStore((state) => state.applyCoupon);
  const appliedCoupon = useCartStore((state) => state.couponCode);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const shipping = subtotal > 99 ? 0 : 8;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="rounded-md border border-gray-200 bg-white p-10 text-center">
        <h2 className="text-xl font-semibold">Your cart is empty</h2>
        <p className="mt-2 text-sm text-gray-600">Start shopping to add fashion pieces you love.</p>
        <Link href="/shop" className="btn-primary mt-6">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="space-y-4">
        {items.map((item) => (
          <div key={`${item.productId}-${item.size}-${item.color}`} className="rounded-md border border-gray-200 p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-xs text-gray-500">
                  SKU: {item.sku} {item.size ? `| Size: ${item.size}` : ""}{" "}
                  {item.color ? `| Color: ${item.color}` : ""}
                </p>
                <p className="mt-1 text-sm">{currency(item.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(event) =>
                    updateQty(item.productId, Number(event.target.value), item.size, item.color)
                  }
                  className="w-20 rounded border border-gray-300 px-3 py-2"
                />
                <button
                  onClick={() => removeItem(item.productId, item.size, item.color)}
                  className="rounded border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <aside className="h-fit rounded-md border border-gray-200 p-4">
        <h3 className="text-lg font-semibold">Order Summary</h3>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{currency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : currency(shipping)}</span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>{currency(total)}</span>
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <label className="text-sm font-medium">Coupon code</label>
          <div className="flex gap-2">
            <input
              value={coupon}
              onChange={(event) => setCoupon(event.target.value)}
              className="w-full rounded border px-3 py-2 text-sm"
              placeholder="WELCOME10"
            />
            <button
              className="rounded border border-gray-300 px-3 py-2 text-sm"
              onClick={() => coupon && applyCoupon(coupon)}
            >
              Apply
            </button>
          </div>
          {appliedCoupon && <p className="text-xs text-emerald-600">Coupon {appliedCoupon} applied.</p>}
        </div>

        <div className="mt-6 space-y-2">
          <Link href="/shop" className="btn-outline w-full">
            Continue Shopping
          </Link>
          <Link href="/checkout" className="btn-primary w-full">
            Checkout
          </Link>
        </div>
      </aside>
    </div>
  );
}
