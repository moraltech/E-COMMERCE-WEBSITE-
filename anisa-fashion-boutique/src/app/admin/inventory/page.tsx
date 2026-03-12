import { prisma } from "@/lib/prisma";

export default async function AdminInventoryPage() {
  const products = await prisma.product.findMany({
    orderBy: { stock: "asc" },
    take: 100,
    select: { id: true, name: true, sku: true, stock: true },
  });
  const lowStock = products.filter((product) => product.stock <= 10);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Inventory</h1>
      <div className="rounded border border-orange-300 bg-orange-50 p-4">
        <h2 className="font-semibold">Low Stock Alerts ({lowStock.length})</h2>
        <p className="mt-1 text-sm text-gray-700">Products with stock under 10 units require restocking.</p>
      </div>
      <div className="rounded border border-gray-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Warehouse Inventory</h2>
        <div className="mt-3 space-y-2">
          {products.map((product) => (
            <div key={product.id} className="flex items-center justify-between rounded border p-3 text-sm">
              <span>
                {product.name} <span className="text-gray-500">({product.sku})</span>
              </span>
              <span className={product.stock <= 10 ? "font-semibold text-red-600" : "font-medium"}>
                {product.stock} in stock
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
