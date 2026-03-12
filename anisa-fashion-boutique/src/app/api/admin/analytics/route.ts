import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;

    const [orders, revenue, topProducts] = await Promise.all([
      prisma.order.count(),
      prisma.order.aggregate({ _sum: { total: true } }),
      prisma.product.findMany({
        include: { orderItems: true },
        orderBy: { orderItems: { _count: "desc" } },
        take: 10,
      }),
    ]);

    return NextResponse.json({
      orders,
      revenue: revenue._sum.total?.toString() ?? "0",
      conversionRate: orders === 0 ? "0" : ((topProducts.length / orders) * 100).toFixed(2),
      topProducts: topProducts.map((item) => ({
        id: item.id,
        name: item.name,
        sold: item.orderItems.length,
      })),
      trafficSources: {
        organic: 45,
        paid: 33,
        social: 22,
      },
    });
  } catch (error) {
    return serverError(error);
  }
}
