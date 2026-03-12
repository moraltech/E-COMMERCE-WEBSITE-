import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;

    const items = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return NextResponse.json({
      items: items.map((item) => ({
        ...item,
        status: item.status,
        paymentStatus: item.paymentStatus,
        total: item.total.toString(),
      })),
    });
  } catch (error) {
    return serverError(error);
  }
}
