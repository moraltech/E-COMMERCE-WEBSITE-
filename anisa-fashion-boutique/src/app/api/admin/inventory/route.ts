import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;

    const items = await prisma.product.findMany({
      orderBy: { stock: "asc" },
      select: {
        id: true,
        name: true,
        sku: true,
        stock: true,
      },
    });

    return NextResponse.json({
      items,
      lowStock: items.filter((item) => item.stock <= 10),
    });
  } catch (error) {
    return serverError(error);
  }
}
