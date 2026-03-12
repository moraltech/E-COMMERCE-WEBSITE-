import { prisma } from "@/lib/prisma";
import { currency } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const [orderCount, productCount, customerCount, revenueAgg, topProducts] = await Promise.all([
    prisma.order.count(),
    prisma.product.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.product.findMany({
      include: { orderItems: true },
      orderBy: { orderItems: { _count: "desc" } },
      take: 5,
    }),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Sales Revenue" value={currency(revenueAgg._sum.total?.toString() ?? 0)} />
        <MetricCard label="Orders" value={String(orderCount)} />
        <MetricCard label="Customers" value={String(customerCount)} />
        <MetricCard label="Products" value={String(productCount)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded border border-gray-200 bg-white p-4">
          <h2 className="text-lg font-semibold">Top Selling Products</h2>
          <div className="mt-3 space-y-2">
            {topProducts.map((product) => (
              <div key={product.id} className="flex items-center justify-between rounded border p-3 text-sm">
                <span>{product.name}</span>
                <span>{product.orderItems.length} sold</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded border border-gray-200 bg-white p-4">
          <h2 className="text-lg font-semibold">Conversion & Traffic</h2>
          <div className="mt-3 space-y-2 text-sm text-gray-600">
            <p>Conversion rate: 3.9%</p>
            <p>Traffic sources: Organic 45%, Paid 33%, Social 22%</p>
            <p>Average order value: {currency(orderCount ? Number(revenueAgg._sum.total ?? 0) / orderCount : 0)}</p>
          </div>
        </section>
      </div>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-gray-200 bg-white p-4">
      <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}
