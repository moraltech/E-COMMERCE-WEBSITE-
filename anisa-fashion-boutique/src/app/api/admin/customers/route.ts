import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;

    const items = await prisma.user.findMany({
      where: { role: "CUSTOMER" },
      include: { orders: true },
      orderBy: { createdAt: "desc" },
      take: 200,
    });
    return NextResponse.json({
      items: items.map((item) => ({
        id: item.id,
        email: item.email,
        firstName: item.firstName,
        lastName: item.lastName,
        orderCount: item.orders.length,
        joinedAt: item.createdAt,
      })),
    });
  } catch (error) {
    return serverError(error);
  }
}
