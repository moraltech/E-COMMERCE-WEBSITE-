"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { currency } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

type PaymentMethod = "STRIPE" | "PAYPAL" | "CARD";

export function CheckoutClient() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const couponCode = useCartStore((state) => state.couponCode);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("STRIPE");
  const [loading, setLoading] = useState(false);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const shipping = subtotal > 99 ? 0 : 8;
  const total = subtotal + shipping;

  async function placeOrder(formData: FormData) {
    if (items.length === 0) return;
    setLoading(true);
    const payload = {
      email: formData.get("email"),
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      shippingAddress: {
        line1: formData.get("shippingLine1"),
        line2: formData.get("shippingLine2"),
        city: formData.get("shippingCity"),
        state: formData.get("shippingState"),
        postalCode: formData.get("shippingPostalCode"),
        country: formData.get("shippingCountry"),
      },
      billingAddress: {
        line1: formData.get("billingLine1"),
        line2: formData.get("billingLine2"),
        city: formData.get("billingCity"),
        state: formData.get("billingState"),
        postalCode: formData.get("billingPostalCode"),
        country: formData.get("billingCountry"),
      },
      shippingMethod: formData.get("shippingMethod"),
      paymentProvider: paymentMethod,
      couponCode,
      cartItems: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
      })),
    };

    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setLoading(false);
      alert("Unable to place order. Please try again.");
      return;
    }

    const order = (await response.json()) as { orderNumber: string };
    clearCart();
    router.push(`/order-confirmation/${order.orderNumber}`);
  }

  if (items.length === 0) {
    return (
      <div className="rounded border border-gray-200 bg-white p-8 text-center">
        <p>Your cart is empty. Add products before checkout.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          void placeOrder(new FormData(event.currentTarget));
        }}
      >
        <section className="rounded border border-gray-200 p-4">
          <h2 className="text-lg font-semibold">Guest or Account Checkout</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <input name="email" type="email" required placeholder="Email" className="rounded border px-3 py-2" />
            <input name="firstName" required placeholder="First name" className="rounded border px-3 py-2" />
            <input name="lastName" required placeholder="Last name" className="rounded border px-3 py-2" />
          </div>
        </section>

        <section className="rounded border border-gray-200 p-4">
          <h2 className="text-lg font-semibold">Shipping Information</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <input name="shippingLine1" required placeholder="Address line 1" className="rounded border px-3 py-2" />
            <input name="shippingLine2" placeholder="Address line 2" className="rounded border px-3 py-2" />
            <input name="shippingCity" required placeholder="City" className="rounded border px-3 py-2" />
            <input name="shippingState" required placeholder="State" className="rounded border px-3 py-2" />
            <input
              name="shippingPostalCode"
              required
              placeholder="Postal code"
              className="rounded border px-3 py-2"
            />
            <input name="shippingCountry" required placeholder="Country" className="rounded border px-3 py-2" />
          </div>
          <select name="shippingMethod" className="mt-3 rounded border px-3 py-2 text-sm">
            <option value="Standard (3-5 days)">Standard (3-5 days)</option>
            <option value="Express (1-2 days)">Express (1-2 days)</option>
          </select>
        </section>

        <section className="rounded border border-gray-200 p-4">
          <h2 className="text-lg font-semibold">Billing Address</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <input name="billingLine1" required placeholder="Address line 1" className="rounded border px-3 py-2" />
            <input name="billingLine2" placeholder="Address line 2" className="rounded border px-3 py-2" />
            <input name="billingCity" required placeholder="City" className="rounded border px-3 py-2" />
            <input name="billingState" required placeholder="State" className="rounded border px-3 py-2" />
            <input
              name="billingPostalCode"
              required
              placeholder="Postal code"
              className="rounded border px-3 py-2"
            />
            <input name="billingCountry" required placeholder="Country" className="rounded border px-3 py-2" />
          </div>
        </section>

        <section className="rounded border border-gray-200 p-4">
          <h2 className="text-lg font-semibold">Payment Method</h2>
          <div className="mt-4 grid gap-2 md:grid-cols-3">
            <button
              type="button"
              className={`rounded border px-3 py-2 text-sm ${paymentMethod === "STRIPE" ? "border-black bg-black text-white" : "border-gray-300"}`}
              onClick={() => setPaymentMethod("STRIPE")}
            >
              Stripe (Cards / Apple Pay / Google Pay)
            </button>
            <button
              type="button"
              className={`rounded border px-3 py-2 text-sm ${paymentMethod === "PAYPAL" ? "border-black bg-black text-white" : "border-gray-300"}`}
              onClick={() => setPaymentMethod("PAYPAL")}
            >
              PayPal
            </button>
            <button
              type="button"
              className={`rounded border px-3 py-2 text-sm ${paymentMethod === "CARD" ? "border-black bg-black text-white" : "border-gray-300"}`}
              onClick={() => setPaymentMethod("CARD")}
            >
              Card (Visa / MasterCard)
            </button>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Payment intents and PayPal order APIs are configured on the backend. Use sandbox credentials in
            environment variables.
          </p>
        </section>

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "Placing order..." : "Place Order"}
        </button>
      </form>

      <aside className="h-fit rounded border border-gray-200 p-4">
        <h3 className="text-lg font-semibold">Order Summary</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {items.map((item) => (
            <li key={`${item.productId}-${item.size}-${item.color}`} className="flex justify-between gap-3">
              <span className="line-clamp-2">
                {item.name} × {item.quantity}
              </span>
              <span>{currency(item.quantity * item.price)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{currency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{shipping ? currency(shipping) : "Free"}</span>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span>{currency(total)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
