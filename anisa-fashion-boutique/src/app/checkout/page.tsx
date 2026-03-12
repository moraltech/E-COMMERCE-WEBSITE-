import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout/checkout-client";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Secure checkout with Stripe, PayPal, and card payments.",
};

export default function CheckoutPage() {
  return (
    <main className="container-x py-8">
      <h1 className="mb-6 text-2xl font-semibold">Checkout</h1>
      <CheckoutClient />
    </main>
  );
}
