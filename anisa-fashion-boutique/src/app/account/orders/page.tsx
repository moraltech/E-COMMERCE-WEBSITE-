import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUserFromCookies } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { currency } from "@/lib/utils";

export default async function AccountOrdersPage() {
  const user = await getCurrentUserFromCookies();
  if (!user) redirect("/account/login?next=/account/orders");

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div className="rounded border border-gray-200 p-5">
      <h1 className="text-2xl font-semibold">Order History</h1>
      <div className="mt-5 space-y-3">
        {orders.length === 0 ? (
          <p className="text-sm text-gray-600">You have no orders yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="rounded border border-gray-200 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold">{order.orderNumber}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()} · {order.status}
                  </p>
                </div>
                <p className="font-semibold">{currency(order.total.toString())}</p>
              </div>
              <div className="mt-2 text-sm text-gray-600">
                {order.items.length} item(s) · {order.shippingMethod}
              </div>
              <Link
                href={`/order-confirmation/${order.orderNumber}`}
                className="mt-2 inline-block text-sm font-medium"
              >
                View details →
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
