import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;

    const products = await prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" },
    });

    const headers = ["name", "slug", "sku", "brand", "category", "price", "salePrice", "stock", "isActive"];
    const rows = products.map((product) => [
      product.name,
      product.slug,
      product.sku,
      product.brand,
      product.category.name,
      product.price.toString(),
      product.salePrice?.toString() ?? "",
      String(product.stock),
      String(product.isActive),
    ]);

    const escapeCell = (value: string) => `"${value.replace(/"/g, '""')}"`;
    const csv = [headers.join(","), ...rows.map((row) => row.map(escapeCell).join(","))].join("\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="anisa-products-${Date.now()}.csv"`,
      },
    });
  } catch (error) {
    return serverError(error);
  }
}
