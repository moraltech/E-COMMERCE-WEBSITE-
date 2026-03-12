import { OrderManager } from "@/components/admin/order-manager";
import { prisma } from "@/lib/prisma";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    select: {
      id: true,
      orderNumber: true,
      email: true,
      status: true,
      total: true,
      paymentStatus: true,
    },
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Order Management</h1>
      <OrderManager
        initialOrders={orders.map((order) => ({
          ...order,
          status: order.status,
          paymentStatus: order.paymentStatus,
          total: order.total.toString(),
        }))}
      />
    </div>
  );
}
