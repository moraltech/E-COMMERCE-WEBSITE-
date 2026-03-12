import { prisma } from "@/lib/prisma";

export default async function AdminCustomersPage() {
  const customers = await prisma.user.findMany({
    where: { role: "CUSTOMER" },
    include: { orders: true },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <div className="rounded border border-gray-200 bg-white p-4">
      <h1 className="text-2xl font-semibold">Customer Management</h1>
      <p className="mt-2 text-sm text-gray-600">View customers, order history, and customer-level analytics.</p>
      <div className="mt-4 space-y-2">
        {customers.map((customer) => (
          <div key={customer.id} className="rounded border p-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold">
                  {customer.firstName} {customer.lastName}
                </p>
                <p className="text-xs text-gray-500">{customer.email}</p>
              </div>
              <p className="text-sm">{customer.orders.length} orders</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
