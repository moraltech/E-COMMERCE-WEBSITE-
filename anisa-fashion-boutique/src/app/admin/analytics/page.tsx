import { prisma } from "@/lib/prisma";
import { currency } from "@/lib/utils";

export default async function AdminAnalyticsPage() {
  const [revenue, orders, delivered, products] = await Promise.all([
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.order.count(),
    prisma.order.count({ where: { status: "DELIVERED" } }),
    prisma.product.findMany({
      include: { orderItems: true },
      orderBy: { orderItems: { _count: "desc" } },
      take: 10,
    }),
  ]);

  const conversionRate = orders === 0 ? 0 : (delivered / orders) * 100;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Analytics Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <AnalyticsCard label="Sales Revenue" value={currency(revenue._sum.total?.toString() ?? 0)} />
        <AnalyticsCard label="Orders" value={String(orders)} />
        <AnalyticsCard label="Conversion Rate" value={`${conversionRate.toFixed(2)}%`} />
      </div>
      <section className="rounded border border-gray-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Top Selling Products</h2>
        <div className="mt-3 space-y-2">
          {products.map((product) => (
            <div key={product.id} className="flex items-center justify-between rounded border p-3 text-sm">
              <span>{product.name}</span>
              <span>{product.orderItems.length} units sold</span>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded border border-gray-200 bg-white p-4 text-sm text-gray-600">
        <h2 className="text-lg font-semibold text-black">Traffic Sources</h2>
        <p className="mt-2">Organic Search: 45%</p>
        <p>Paid Ads: 33%</p>
        <p>Social Media: 22%</p>
      </section>
    </div>
  );
}

function AnalyticsCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-gray-200 bg-white p-4">
      <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}
