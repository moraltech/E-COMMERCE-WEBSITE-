import { ProductManager } from "@/components/admin/product-manager";
import { prisma } from "@/lib/prisma";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, slug: true, sku: true, stock: true },
    take: 60,
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Product Management</h1>
      <ProductManager initialProducts={products} />
    </div>
  );
}
