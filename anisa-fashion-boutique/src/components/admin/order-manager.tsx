"use client";

import { useState } from "react";

type Order = {
  id: string;
  orderNumber: string;
  email: string;
  status: string;
  total: string;
  paymentStatus: string;
};

const statuses = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"];

export function OrderManager({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState(initialOrders);

  async function refresh() {
    const response = await fetch("/api/admin/orders");
    const data = (await response.json()) as { items: Order[] };
    setOrders(data.items);
  }

  async function changeStatus(orderId: string, status: string) {
    await fetch(`/api/admin/orders/${orderId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await refresh();
  }

  async function refund(orderId: string) {
    await fetch(`/api/admin/orders/${orderId}/refund`, { method: "POST" });
    await refresh();
  }

  return (
    <div className="rounded border border-gray-200 bg-white p-4">
      <h2 className="text-lg font-semibold">Orders</h2>
      <div className="mt-4 space-y-2">
        {orders.map((order) => (
          <div key={order.id} className="rounded border p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-semibold">{order.orderNumber}</p>
                <p className="text-xs text-gray-500">
                  {order.email} · {order.paymentStatus}
                </p>
              </div>
              <p className="font-semibold">${order.total}</p>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <select
                className="rounded border px-2 py-1 text-sm"
                value={order.status}
                onChange={(event) => changeStatus(order.id, event.target.value)}
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              <button
                className="rounded border border-red-300 px-3 py-1 text-sm text-red-600"
                onClick={() => refund(order.id)}
              >
                Refund
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
