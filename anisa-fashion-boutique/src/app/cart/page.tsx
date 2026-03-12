import type { Metadata } from "next";
import { CartClient } from "@/components/cart/cart-client";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your items, coupons, and shipping before checkout.",
};

export default function CartPage() {
  return (
    <main className="container-x py-8">
      <h1 className="mb-6 text-2xl font-semibold">Shopping Cart</h1>
      <CartClient />
    </main>
  );
}
