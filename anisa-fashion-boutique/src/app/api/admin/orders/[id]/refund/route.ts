import { PaymentStatus } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/guards";
import { serverError } from "@/lib/api";

type Props = { params: Promise<{ id: string }> };

export async function POST(req: NextRequest, { params }: Props) {
  try {
    const admin = await requireAdmin(req);
    if (admin.response) return admin.response;
    const { id } = await params;

    const order = await prisma.order.update({
      where: { id },
      data: {
        status: "REFUNDED",
        paymentStatus: PaymentStatus.REFUNDED,
      },
    });
    return NextResponse.json(order);
  } catch (error) {
    return serverError(error);
  }
}
