import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { currency } from "@/lib/utils";

type ConfirmationProps = {
  params: Promise<{ orderNumber: string }>;
};

export const metadata: Metadata = {
  title: "Order Confirmation",
};

export default async function OrderConfirmationPage({ params }: ConfirmationProps) {
  const { orderNumber } = await params;
  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true },
  });

  if (!order) notFound();

  return (
    <main className="container-x py-10">
      <div className="rounded-md border border-gray-200 p-6">
        <h1 className="text-2xl font-semibold">Thank you for your order!</h1>
        <p className="mt-2 text-sm text-gray-600">Order Number: {order.orderNumber}</p>
        <p className="text-sm text-gray-600">
          Estimated delivery:{" "}
          {order.estimatedDeliveryAt
            ? new Date(order.estimatedDeliveryAt).toLocaleDateString()
            : "3-5 business days"}
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section>
            <h2 className="text-base font-semibold">Order details</h2>
            <ul className="mt-2 space-y-2 text-sm text-gray-700">
              {order.items.map((item) => (
                <li key={item.id} className="flex justify-between gap-2">
                  <span>
                    {item.productName} × {item.quantity}
                  </span>
                  <span>{currency(item.totalPrice.toString())}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-semibold">Total: {currency(order.total.toString())}</p>
          </section>

          <section>
            <h2 className="text-base font-semibold">Shipping info</h2>
            <p className="mt-2 text-sm text-gray-700">
              {order.firstName} {order.lastName}
            </p>
            <p className="text-sm text-gray-700">{order.shippingAddressLine1}</p>
            {order.shippingAddressLine2 && (
              <p className="text-sm text-gray-700">{order.shippingAddressLine2}</p>
            )}
            <p className="text-sm text-gray-700">
              {order.shippingCity}, {order.shippingState} {order.shippingPostalCode}
            </p>
            <p className="text-sm text-gray-700">{order.shippingCountry}</p>
          </section>
        </div>

        <Link href="/shop" className="btn-primary mt-8">
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}
