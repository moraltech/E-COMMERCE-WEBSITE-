import { Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;
    const items = await prisma.coupon.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json({
      items: items.map((item) => ({
        ...item,
        discountAmount: item.discountAmount?.toString() ?? null,
      })),
    });
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;
    const body = (await req.json()) as {
      code: string;
      description: string;
      discountPercent?: number;
      discountAmount?: number;
    };
    const item = await prisma.coupon.create({
      data: {
        code: body.code.toUpperCase(),
        description: body.description,
        discountPercent: body.discountPercent ?? null,
        discountAmount:
          body.discountAmount !== undefined
            ? new Prisma.Decimal(Number(body.discountAmount).toFixed(2))
            : null,
      },
    });
    return NextResponse.json(item);
  } catch (error) {
    return serverError(error);
  }
}
